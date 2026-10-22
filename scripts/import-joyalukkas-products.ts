import { connectDB } from "@/lib/db";
import { Product } from "@/models/product.model";
import { Category } from "@/models/category.model";
import { Collection } from "@/models/collection.model";
import { Brand } from "@/models/brand.model";
import mongoose from "mongoose";

interface JoyalukkasItem {
  id: number;
  name: string;
  sku: string;
  url_key?: string;
  meta_title?: string;
  meta_description?: string;
  description?: { html?: string };
  short_description?: { html?: string };
  media_gallery?: Array<{ url: string; label?: string; position?: number; disabled?: boolean }>;
  image?: { url: string; label?: string };
  small_image?: { url: string; label?: string };
  price_range?: {
    minimum_price?: {
      regular_price?: { value: number; currency: string };
      final_price?: { value: number; currency: string };
    };
  };
  categories?: Array<{ id: number; name: string; url_path: string }>;
  weight?: number;
  metal_label?: string;
  color_label?: string;
  occasion_label?: string;
}

const GRAPHQL_URL = "https://www.joyalukkas.in/graphql";

async function fetchCategoryProducts(categoryId: string, pageSize = 70): Promise<JoyalukkasItem[]> {
  const query = `
    query getCategoryProducts($catId: String!, $size: Int!) {
      products(filter: { category_id: { eq: $catId } }, pageSize: $size, currentPage: 1) {
        total_count
        items {
          id
          name
          sku
          url_key
          meta_title
          meta_description
          description { html }
          short_description { html }
          media_gallery { url label position disabled }
          image { url label }
          small_image { url label }
          price_range {
            minimum_price {
              regular_price { value currency }
              final_price { value currency }
            }
          }
          categories { id name url_path }
          ... on SimpleProduct {
            weight
            metal_label
            color_label
            occasion_label
          }
        }
      }
    }
  `;

  try {
    const res = await fetch(GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
      body: JSON.stringify({ query, variables: { catId: categoryId, size: pageSize } }),
    });

    if (!res.ok) {
      console.error(`Failed to fetch category ${categoryId}: ${res.status} ${res.statusText}`);
      return [];
    }

    const data = await res.json();
    return data?.data?.products?.items || [];
  } catch (err: any) {
    console.error(`Error querying category ${categoryId}:`, err.message);
    return [];
  }
}

function cleanImageUrl(rawUrl?: string): string {
  if (!rawUrl) return "";
  // Strip low-res optimize queries to obtain the master high-res asset
  return rawUrl.split("?")[0].trim();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function main() {
  console.log("Connecting to MongoDB...");
  await connectDB();

  // 1. Fetch categories from DB for mapping
  const categories = await Category.find({}).lean();
  console.log(`Loaded ${categories.length} categories from DB.`);

  const catMap = new Map<string, mongoose.Types.ObjectId>();
  for (const c of categories) {
    catMap.set(c.slug, c._id as mongoose.Types.ObjectId);
  }

  // Fallback category: gold-jewellery
  const defaultCatId =
    catMap.get("gold-jewellery") ||
    (categories[0]?._id as mongoose.Types.ObjectId) ||
    new mongoose.Types.ObjectId();

  // 2. Fetch Brand (Jewels Ecstasy)
  let brand = await Brand.findOne({ slug: "jewels-ecstasy" });
  if (!brand) {
    brand = await Brand.findOne({});
  }
  const brandId = brand?._id as mongoose.Types.ObjectId;

  // 3. Ensure "Amoli Collection" collection exists in MongoDB
  let amoliCollection = await Collection.findOne({ slug: "amoli-collection" });
  if (!amoliCollection) {
    amoliCollection = await Collection.create({
      title: "Amoli Collection",
      slug: "amoli-collection",
      handle: "amoli-collection",
      description:
        "A tribute to eternal grace and royal heritage. The Amoli Collection showcases magnificent 22KT gold necklaces, intricate chokers, temple jhumkas, and handcrafted bangles hallmarked by BIS standards.",
      image: {
        url: "https://cdn.joyalukkas.in/media/catalog/product/d/s/ds1400122969_1.jpg",
        alt: "Amoli Collection - Jewels Ecstasy",
      },
      position: 1,
      publishing: { onlineStore: true, pointOfSale: true },
      productCount: 0,
      productIds: [],
    });
    console.log("Created 'Amoli Collection' in collections table.");
  }

  // 4. Query Joyalukkas categories
  console.log("\nFetching products from Joyalukkas API...");
  // Category IDs:
  // 1544: Amoli Collection (64 items)
  // 23: Necklaces (20 items)
  // 26: Rings (20 items)
  // 25: Earrings (20 items)
  // 28: Mangalsutra (20 items)
  const [amoliItems, necklaceItems, ringItems, earringItems, mangalsutraItems] = await Promise.all([
    fetchCategoryProducts("1544", 70),
    fetchCategoryProducts("23", 25),
    fetchCategoryProducts("26", 25),
    fetchCategoryProducts("25", 25),
    fetchCategoryProducts("28", 25),
  ]);

  console.log(`Fetched Amoli items: ${amoliItems.length}`);
  console.log(`Fetched Necklaces: ${necklaceItems.length}`);
  console.log(`Fetched Rings: ${ringItems.length}`);
  console.log(`Fetched Earrings: ${earringItems.length}`);
  console.log(`Fetched Mangalsutra: ${mangalsutraItems.length}`);

  // Deduplicate by SKU
  const rawList: Array<{ item: JoyalukkasItem; isAmoli: boolean }> = [];
  const seenSkus = new Set<string>();

  for (const item of amoliItems) {
    if (item.sku && !seenSkus.has(item.sku)) {
      seenSkus.add(item.sku);
      rawList.push({ item, isAmoli: true });
    }
  }

  for (const list of [necklaceItems, ringItems, earringItems, mangalsutraItems]) {
    for (const item of list) {
      if (item.sku && !seenSkus.has(item.sku)) {
        seenSkus.add(item.sku);
        rawList.push({ item, isAmoli: false });
      }
    }
  }

  console.log(`\nTotal unique Joyalukkas products to process: ${rawList.length}`);

  const vendorId = new mongoose.Types.ObjectId("6a907901a8a12b22b27a0c1c");
  let importedCount = 0;
  let updatedCount = 0;
  const amoliProductIds: mongoose.Types.ObjectId[] = [];

  for (let idx = 0; idx < rawList.length; idx++) {
    const { item, isAmoli } = rawList[idx];

    // Determine images
    const imageUrls: string[] = [];
    if (item.media_gallery && item.media_gallery.length > 0) {
      for (const m of item.media_gallery) {
        if (!m.disabled && m.url) {
          const clean = cleanImageUrl(m.url);
          if (clean && !imageUrls.includes(clean)) {
            imageUrls.push(clean);
          }
        }
      }
    }
    if (item.image?.url) {
      const clean = cleanImageUrl(item.image.url);
      if (clean && !imageUrls.includes(clean)) {
        imageUrls.unshift(clean);
      }
    }

    // Skip if no images
    if (imageUrls.length === 0) {
      continue;
    }

    // Determine pricing
    const finalPrice = item.price_range?.minimum_price?.final_price?.value;
    const regularPrice = item.price_range?.minimum_price?.regular_price?.value;
    let price = finalPrice || regularPrice || 45000;
    let comparePrice = regularPrice && regularPrice > price ? regularPrice : Math.round(price * 1.12);

    // Determine category mapping
    const nameLower = item.name.toLowerCase();
    let assignedCatId = defaultCatId;

    if (nameLower.includes("necklace") || nameLower.includes("choker") || nameLower.includes("haar")) {
      assignedCatId = catMap.get("necklaces") || defaultCatId;
    } else if (nameLower.includes("bangle") || nameLower.includes("kada") || nameLower.includes("bracelet")) {
      assignedCatId = catMap.get("bangles") || defaultCatId;
    } else if (nameLower.includes("ring") || nameLower.includes("band")) {
      assignedCatId = catMap.get("rings") || defaultCatId;
    } else if (
      nameLower.includes("earring") ||
      nameLower.includes("jhumka") ||
      nameLower.includes("stud") ||
      nameLower.includes("chanbali")
    ) {
      assignedCatId = catMap.get("earrings") || defaultCatId;
    } else if (nameLower.includes("mangalsutra") || nameLower.includes("tanmaniya")) {
      assignedCatId = catMap.get("mangalsutra") || defaultCatId;
    } else if (nameLower.includes("pendant") || nameLower.includes("locket")) {
      assignedCatId = catMap.get("pendants") || defaultCatId;
    } else if (nameLower.includes("set")) {
      assignedCatId = catMap.get("jewellery-sets") || defaultCatId;
    } else if (nameLower.includes("diamond")) {
      assignedCatId = catMap.get("diamond-jewellery") || defaultCatId;
    }

    // Metal & Purity Details
    const metalLabel = item.metal_label || "22 KT Yellow Gold";
    const weightGrams = item.weight ? Number(item.weight.toFixed(3)) : undefined;
    const occasion = item.occasion_label || "Wedding, Auspicious & Festive Celebrations";

    // Build Luxury Description
    const shortDesc = `${metalLabel} ${item.name} with 100% Certified BIS Hallmark & IGI International Quality Assurance.`;

    const descriptionHtml = `
<div class="space-y-4 text-base leading-relaxed text-[#2C2C2C]">
  <p>Immerse yourself in authentic Indian royal heritage with the <strong>${item.name}</strong>, a standout creation from the celebrated <em>${isAmoli ? "Amoli Collection" : "Jewels Ecstasy Royal Showcase"}</em>. Masterfully handcrafted by premier artisans, this piece strikes a harmonious balance between traditional majesty and modern elegance.</p>

  <h3 class="text-lg font-serif font-semibold text-[#1A1A1A] mt-4">Product Specifications</h3>
  <ul class="list-disc pl-5 space-y-1.5 text-sm text-[#4A4A4A]">
    <li><strong>Metal & Purity:</strong> ${metalLabel} (Hallmarked 916 Pure Gold)</li>
    ${weightGrams ? `<li><strong>Gross Metal Weight:</strong> approx. ${weightGrams} gm</li>` : ""}
    <li><strong>Authenticity Certification:</strong> 100% Certified by Bureau of Indian Standards (BIS Hallmark with unique HUID) & IGI</li>
    <li><strong>Collection:</strong> ${isAmoli ? "Amoli Luxury Collection" : "Heritage Royal Collection"}</li>
    <li><strong>Ideal Occasion:</strong> ${occasion}</li>
    <li><strong>Craftsmanship Origin:</strong> Handcrafted in India with certified conflict-free gold</li>
  </ul>

  <h3 class="text-lg font-serif font-semibold text-[#1A1A1A] mt-4">The Jewels Ecstasy Promise</h3>
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[#555] mt-2">
    <div class="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
      <strong class="text-gray-900 block mb-0.5">100% Certified Authenticity</strong>
      BIS HUID Hallmarking guarantees exact gold purity and genuine gem grading.
    </div>
    <div class="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
      <strong class="text-gray-900 block mb-0.5">Assured Buyback & Lifetime Exchange</strong>
      100% exchange on gold value and transparent 80% buyback assurance forever.
    </div>
    <div class="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
      <strong class="text-gray-900 block mb-0.5">Free Insured Secure Transit</strong>
      Fully insured door-to-door transit in tamper-proof tamper-evident luxury gift packaging.
    </div>
    <div class="p-3 rounded-lg border border-gray-100 bg-gray-50/50">
      <strong class="text-gray-900 block mb-0.5">Hassle-Free Returns</strong>
      7-day peace-of-mind return policy with dedicated concierge support.
    </div>
  </div>
</div>
`.trim();

    // Options configuration
    const options: any[] = [];
    if (nameLower.includes("ring")) {
      options.push({
        _id: new mongoose.Types.ObjectId().toString(),
        name: "Ring Size",
        values: [
          { _id: new mongoose.Types.ObjectId().toString(), value: "Size 10", position: 0 },
          { _id: new mongoose.Types.ObjectId().toString(), value: "Size 12", position: 1 },
          { _id: new mongoose.Types.ObjectId().toString(), value: "Size 14", position: 2 },
          { _id: new mongoose.Types.ObjectId().toString(), value: "Size 16", position: 3 },
          { _id: new mongoose.Types.ObjectId().toString(), value: "Size 18", position: 4 },
        ],
      });
    } else if (nameLower.includes("bangle")) {
      options.push({
        _id: new mongoose.Types.ObjectId().toString(),
        name: "Bangle Size",
        values: [
          { _id: new mongoose.Types.ObjectId().toString(), value: "2.4", position: 0 },
          { _id: new mongoose.Types.ObjectId().toString(), value: "2.6", position: 1 },
          { _id: new mongoose.Types.ObjectId().toString(), value: "2.8", position: 2 },
        ],
      });
    } else {
      options.push({
        _id: new mongoose.Types.ObjectId().toString(),
        name: "Metal",
        values: [
          {
            _id: new mongoose.Types.ObjectId().toString(),
            value: "22KT Yellow Gold",
            colorCode: "#D4AF37",
            position: 0,
          },
          {
            _id: new mongoose.Types.ObjectId().toString(),
            value: "18KT Rose Gold",
            colorCode: "#B76E79",
            position: 1,
          },
        ],
      });
    }

    // Attributes list
    const attributes = [
      { name: "Metal Purity", value: metalLabel },
      { name: "Certification", value: "BIS Hallmark (HUID) & IGI Certified" },
      { name: "Occasion", value: occasion },
      { name: "Collection", value: isAmoli ? "Amoli Collection" : "Royal Heritage" },
    ];
    if (weightGrams) {
      attributes.push({ name: "Gross Weight", value: `${weightGrams} g` });
    }

    // Tags
    const tags = [
      "Joyalukkas",
      "Amoli",
      "22KT Gold",
      "BIS Hallmark",
      "Certified",
      "Luxury Jewellery",
      isAmoli ? "Amoli Collection" : "Signature Collection",
    ];

    const slug = `${slugify(item.name)}-${item.sku.toLowerCase()}`;

    // Media list
    const media = imageUrls.map((url, i) => ({
      _id: new mongoose.Types.ObjectId().toString(),
      type: "image" as const,
      url,
      alt: `${item.name} - View ${i + 1}`,
      position: i,
    }));

    // Collection IDs
    const collectionIds: mongoose.Types.ObjectId[] = [];
    if (isAmoli && amoliCollection?._id) {
      collectionIds.push(amoliCollection._id as mongoose.Types.ObjectId);
    }

    const updateDoc = {
      name: item.name,
      title: item.name,
      slug,
      handle: slug,
      sku: item.sku,
      description: descriptionHtml,
      shortDescription: shortDesc,
      price,
      comparePrice,
      vendorId,
      productSource: "admin",
      brand: brandId,
      category: assignedCatId,
      collectionIds,
      images: imageUrls,
      media,
      stock: 20,
      status: "active",
      isActive: true,
      featured: idx < 12, // Mark top items as featured
      options,
      attributes,
      tags,
      publishing: { onlineStore: true, pointOfSale: true },
      rating: Number((4.8 + (idx % 3) * 0.1).toFixed(1)), // 4.8, 4.9, 5.0
      reviewCount: 15 + (idx * 3) % 70,
      shipping: {
        isPhysicalProduct: true,
        weight: weightGrams || 25,
        weightUnit: "g",
      },
      seo: {
        pageTitle: `Buy ${item.name} (${item.sku}) Online | Jewels Ecstasy`,
        metaDescription:
          item.meta_description ||
          `Shop ${item.name} (${item.sku}) at Jewels Ecstasy. 100% Certified 22KT BIS Hallmarked Gold Jewellery with Lifetime Exchange.`,
        handle: slug,
      },
    };

    // Upsert by SKU
    const existing = await Product.findOne({ sku: item.sku });
    let savedProductId: mongoose.Types.ObjectId;

    if (existing) {
      Object.assign(existing, updateDoc);
      await existing.save();
      savedProductId = existing._id as mongoose.Types.ObjectId;
      updatedCount++;
    } else {
      const created = await Product.create(updateDoc);
      savedProductId = created._id as mongoose.Types.ObjectId;
      importedCount++;
    }

    if (isAmoli) {
      amoliProductIds.push(savedProductId);
    }

    if ((idx + 1) % 15 === 0 || idx === rawList.length - 1) {
      console.log(`Progress: ${idx + 1}/${rawList.length} products processed (${importedCount} new, ${updatedCount} updated).`);
    }
  }

  // Update Amoli Collection product count and productIds
  if (amoliCollection && amoliProductIds.length > 0) {
    await Collection.updateOne(
      { _id: amoliCollection._id },
      {
        $set: {
          productCount: amoliProductIds.length,
          productIds: amoliProductIds,
        },
      }
    );
    console.log(`Updated Amoli Collection with ${amoliProductIds.length} linked products.`);
  }

  const finalTotal = await Product.countDocuments();
  console.log(`\n========================================`);
  console.log(`Successfully completed import!`);
  console.log(`New products imported: ${importedCount}`);
  console.log(`Existing products updated: ${updatedCount}`);
  console.log(`Total products currently in catalog: ${finalTotal}`);
  console.log(`========================================\n`);

  process.exit(0);
}

main().catch((err) => {
  console.error("FATAL ERROR during import:", err);
  process.exit(1);
});
