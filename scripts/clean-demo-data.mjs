import { MongoClient, ObjectId } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || "storify";

if (!MONGODB_URI) {
  console.error("❌ MONGODB_URI is required");
  process.exit(1);
}

async function cleanDemoData() {
  const client = new MongoClient(MONGODB_URI);
  try {
    await client.connect();
    const db = client.db(MONGODB_DB_NAME);
    console.log(`✓ Connected to MongoDB database: ${MONGODB_DB_NAME}`);

    const stats = {};

    // 1. Clear transactional & activity collections
    const collectionsToClear = [
      "orders",
      "ordercomments",
      "carts",
      "wishlists",
      "reviews",
      "coupons",
      "ledgerentries",
      "slidermetricdailies",
      "boostcampaigns",
      "boostslotdays",
      "boostpositions",
      "boostmetricdailies",
      "audit_logs",
      "notifications",
      "platformpayments",
      "customerprofiles",
      "abandonedcheckouts",
      "checkoutattempts",
    ];

    for (const colName of collectionsToClear) {
      const col = db.collection(colName);
      const count = await col.countDocuments();
      if (count > 0) {
        const res = await col.deleteMany({});
        stats[colName] = res.deletedCount;
        console.log(`   ✓ Cleared ${colName}: removed ${res.deletedCount} documents`);
      }
    }

    // 2. Remove demo customer users (keeping admin & staff & vendors)
    const customerUsers = await db
      .collection("user")
      .find({ role: "customer" }, { projection: { _id: 1, email: 1 } })
      .toArray();

    if (customerUsers.length > 0) {
      const customerIds = customerUsers.map((u) => u._id);
      const customerIdStrings = customerUsers.map((u) => String(u._id));

      // Remove customer accounts and sessions
      const userDel = await db.collection("user").deleteMany({ role: "customer" });
      const accDel = await db.collection("account").deleteMany({
        userId: { $in: [...customerIds, ...customerIdStrings] },
      });
      const sessDel = await db.collection("session").deleteMany({
        userId: { $in: [...customerIds, ...customerIdStrings] },
      });

      stats["user (customers)"] = userDel.deletedCount;
      stats["account (customer)"] = accDel.deletedCount;
      stats["session (customer)"] = sessDel.deletedCount;

      console.log(`   ✓ Cleared demo customers from user: removed ${userDel.deletedCount} users`);
      console.log(`   ✓ Cleared customer accounts/sessions: removed ${accDel.deletedCount} accounts, ${sessDel.deletedCount} sessions`);
    }

    // 3. Verify preserved collections
    const productsCount = await db.collection("products").countDocuments();
    const categoriesCount = await db.collection("categories").countDocuments();
    const adminCount = await db.collection("user").countDocuments({ role: "admin" });
    const settingsCount = await db.collection("settings").countDocuments();

    console.log("\n=========================================");
    console.log("✅ Demo data cleaned successfully!");
    console.log("=========================================");
    console.log(`📦 Preserved Products:   ${productsCount}`);
    console.log(`📂 Preserved Categories: ${categoriesCount}`);
    console.log(`👤 Preserved Admin(s):   ${adminCount}`);
    console.log(`⚙️  Preserved Settings:   ${settingsCount}`);
    console.log("=========================================\n");
  } catch (error) {
    console.error("❌ Cleanup failed:", error);
    process.exit(1);
  } finally {
    await client.close();
  }
}

cleanDemoData();
