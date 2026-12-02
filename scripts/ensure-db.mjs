import { MongoClient } from "mongodb";
import { restoreDatabase } from "./restore-store-data.mjs";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || "storify";

async function main() {
  const client = new MongoClient(MONGODB_URI, {
    serverSelectionTimeoutMS: 2500,
    connectTimeoutMS: 2500,
  });

  try {
    await client.connect();
    const db = client.db(MONGODB_DB_NAME);

    // Check if store is already initialized
    const [adminUser, settings, productsCount] = await Promise.all([
      db.collection("user").findOne({
        $or: [{ role: "admin" }, { roles: "admin" }],
      }),
      db.collection("settings").findOne({}, { projection: { installedAt: 1, "general.storeName": 1 } }),
      db.collection("products").countDocuments(),
    ]);

    // An installed store with no products is valid (the owner removed the
    // demo catalogue); only a store that was never installed gets seeded.
    const isInstalled = Boolean(adminUser || settings?.installedAt);

    if (isInstalled) {
      const storeName = settings?.general?.storeName || "Jewels Ecstasy";
      console.log(`✓ Database already configured for: "${storeName}" (${productsCount} products)`);
      return;
    }

    console.log("\n=======================================================");
    console.log("⚡ Fresh database detected!");
    console.log("📦 Auto-initializing Jewels Ecstasy theme, catalog & admin...");
    console.log("=======================================================");

    await restoreDatabase({ silent: false, forceDrop: false });

    console.log("=======================================================\n");
  } catch (err) {
    // If Mongo is not running, log a clear hint so developer knows
    if (err.message?.includes("connect") || err.name === "MongoServerSelectionError") {
      console.warn("\n⚠️  [Storify] Could not connect to MongoDB database.");
      console.warn("👉 Please ensure MongoDB is running or MONGODB_URI in .env is correct.\n");
    } else {
      console.warn("⚠️  [Storify] Database initialization check note:", err.message);
    }
  } finally {
    try {
      await client.close();
    } catch {}
  }
}

main().then(() => process.exit(0)).catch(() => process.exit(0));
