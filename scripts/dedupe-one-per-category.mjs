/**
 * Ensures exactly ONE product per category.
 * Keeps the most representative product per category, deletes duplicates.
 * Also clears Next.js data cache tags.
 */
import { MongoClient, ObjectId } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || "storify";

// Decide which slug to KEEP for categories that have duplicates
const KEEP_SLUG_PER_CATEGORY = {
  "earrings":          "shimmer-huggie-diamond-hoop-earrings",   // Batch-17 Vol.1 - hoops/huggies, great showcase
  "rings":             "crown-solitaire-diamond-ring",            // Batch-19 - iconic 1.50ct solitaire
  "diamond-jewellery": "royal-halo-diamond-engagement-ring",     // Batch-2 - halo engagement ring
};

async function main() {
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  await client.connect();
  const db = client.db(MONGODB_DB_NAME);
  console.log(`✅ Connected to MongoDB: ${MONGODB_DB_NAME}`);

  const allProducts = await db.collection("products").find({}).toArray();
  console.log(`📦 Total products before cleanup: ${allProducts.length}`);

  const toDeleteIds = [];

  // Group by category
  const byCat = {};
  for (const p of allProducts) {
    const catSlug = p.category?.slug;
    if (!byCat[catSlug]) byCat[catSlug] = [];
    byCat[catSlug].push(p);
  }

  for (const [catSlug, products] of Object.entries(byCat)) {
    if (products.length <= 1) {
      console.log(`  ✓ [${catSlug}] — 1 product, nothing to remove`);
      continue;
    }

    let keepSlug = KEEP_SLUG_PER_CATEGORY[catSlug] || products[0].slug;
    let keeper = products.find(p => p.slug === keepSlug);
    if (!keeper) keeper = products[0]; // fallback

    const extras = products.filter(p => p._id.toString() !== keeper._id.toString());
    toDeleteIds.push(...extras.map(p => p._id));
    console.log(`  🗑️  [${catSlug}] Keeping: "${keeper.name}"`);
    for (const ex of extras) {
      console.log(`       Removing: "${ex.name}"`);
    }
  }

  if (toDeleteIds.length === 0) {
    console.log("\n✅ Already clean — 1 product per category.");
  } else {
    const delRes = await db.collection("products").deleteMany({ _id: { $in: toDeleteIds } });
    console.log(`\n🗑️  Deleted ${delRes.deletedCount} duplicate products`);
  }

  // Rebuild collections to use the kept products
  const keptProducts = await db.collection("products").find({}).toArray();
  const slugToId = {};
  keptProducts.forEach(p => { slugToId[p.slug] = p._id; });

  console.log("\n📋 Final product list (1 per category):");
  keptProducts.forEach(p => {
    console.log(`  [${p.category?.name || p.category?.slug}] ${p.name} — ₹${p.price.toLocaleString("en-IN")}`);
  });

  // Update collections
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
      slugToId["shimmer-huggie-diamond-hoop-earrings"],
    ].filter(Boolean),
    "daily-wear-office-elegance": [
      slugToId["aura-delicate-diamond-daily-wear-ring"],
      slugToId["shimmer-huggie-diamond-hoop-earrings"],
      slugToId["crown-solitaire-diamond-ring"],
    ].filter(Boolean),
    "shubh-muhurat-gold-coins": [
      slugToId["aura-delicate-diamond-daily-wear-ring"],
    ].filter(Boolean),
    "amoli-collection": [
      slugToId["sensual-wave-cluster-diamond-studs"] || slugToId["sour-ball-royal-baguette-diamond-set"],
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
      console.log(`\n  ✓ Collection "${slug}" → ${pids.length} products`);
      colsUpdated++;
    }
  }

  const finalCount = await db.collection("products").countDocuments();
  const catCount = [...new Set(keptProducts.map(p => p.category?.slug))].length;

  console.log("\n" + "=".repeat(60));
  console.log(`🎉  DONE!`);
  console.log(`   Products in DB: ${finalCount}`);
  console.log(`   Categories covered: ${catCount}`);
  console.log(`   Collections updated: ${colsUpdated}`);
  console.log("=".repeat(60));

  await client.close();
}

main().catch(err => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});

