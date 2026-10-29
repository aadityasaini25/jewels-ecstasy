/**
 * Clears all existing products from the store and inserts 18 curated B2B sample products.
 * Each product comes from a real folder in the B2C Subscription samples pack.
 * Run: node --env-file=.env scripts/import-b2b-products.mjs
 */
import { MongoClient, ObjectId } from "mongodb";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || "storify";

const productsJson = JSON.parse(
  readFileSync(path.join(__dirname, "../data/b2b-products.json"), "utf8")
);

async function main() {
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  await client.connect();
  const db = client.db(MONGODB_DB_NAME);
  console.log(`✅ Connected to MongoDB: ${MONGODB_DB_NAME}`);

  // ── 1. Remove ALL existing products ──────────────────────────────────────
  const delResult = await db.collection("products").deleteMany({});
  console.log(`🗑️  Deleted ${delResult.deletedCount} existing products`);

  // Clean up orphaned carts and barcode registry
  await db.collection("carts").deleteMany({});
  await db.collection("barcoderegistries").deleteMany({});
  console.log("🗑️  Cleared carts and barcode registries");

  // ── 2. Prep and insert new products ──────────────────────────────────────
  const now = new Date();
  const vendorId = new ObjectId("6a907901a8a12b22b27a0c1c");

  const docs = productsJson.map((p) => ({
    ...p,
    _id: new ObjectId(),
    vendorId,
    brand: {
      _id: new ObjectId(p.brand._id),
      name: p.brand.name,
    },
    category: {
      _id: new ObjectId(p.category._id),
      name: p.category.name,
      slug: p.category.slug,
    },
    createdAt: now,
    updatedAt: now,
  }));

  const insertResult = await db.collection("products").insertMany(docs);
  console.log(`✨ Inserted ${Object.keys(insertResult.insertedIds).length} new B2B sample products`);

  // ── 3. Update collections to reference new product IDs ───────────────────
  const slugToId = {};
  docs.forEach((d) => { slugToId[d.slug] = d._id; });

  const collectionsMap = {
    "royal-bridal-symphony": [
      slugToId["royal-halo-diamond-engagement-ring"],
      slugToId["sour-ball-royal-baguette-diamond-set"],
      slugToId["classic-heritage-diamond-tennis-bracelet"],
    ].filter(Boolean),
    "temple-heritage-antique-gold": [
      slugToId["aura-delicate-diamond-daily-wear-ring"],
      slugToId["valentine-heart-diamond-pendant-necklace"],
      slugToId["elegance-entwined-diamond-band-ring"],
    ].filter(Boolean),
    "certified-solitaire-diamonds": [
      slugToId["crown-solitaire-diamond-ring"],
      slugToId["timeless-solitaire-diamond-pendant"],
      slugToId["classic-solitaire-diamond-stud-earrings"],
    ].filter(Boolean),
    "daily-wear-office-elegance": [
      slugToId["aura-delicate-diamond-daily-wear-ring"],
      slugToId["shimmer-huggie-diamond-hoop-earrings"],
      slugToId["chic-minimalist-diamond-stackable-ring"],
      slugToId["mawwdern-contemporary-diamond-stud-earrings"],
    ].filter(Boolean),
    "shubh-muhurat-gold-coins": [
      slugToId["elegance-entwined-diamond-band-ring"],
    ].filter(Boolean),
  };

  let colsUpdated = 0;
  for (const [slug, pids] of Object.entries(collectionsMap)) {
    if (!pids.length) continue;
    const res = await db.collection("collections").updateOne(
      { slug },
      { $set: { productIds: pids } }
    );
    if (res.matchedCount) {
      console.log(`  ✓ Collection "${slug}" updated with ${pids.length} products`);
      colsUpdated++;
    }
  }

  // ── 4. Summary ───────────────────────────────────────────────────────────
  const finalCount = await db.collection("products").countDocuments();
  console.log("\n" + "=".repeat(60));
  console.log(`🎉  DONE! Store products replaced successfully.`);
  console.log(`   Products in DB: ${finalCount}`);
  console.log(`   Collections updated: ${colsUpdated}`);
  console.log("=".repeat(60));

  await client.close();
}

main().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});

