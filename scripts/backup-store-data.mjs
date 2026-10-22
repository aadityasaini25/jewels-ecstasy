import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { MongoClient, BSON } from "mongodb";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SNAPSHOT_DIR = path.join(__dirname, "..", "data", "store-snapshot");

// Read environment variables if not already set
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || "storify";

async function backup() {
  console.log(`📦 Connecting to MongoDB: ${MONGODB_URI} (${MONGODB_DB_NAME})`);
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const db = client.db(MONGODB_DB_NAME);

    if (!fs.existsSync(SNAPSHOT_DIR)) {
      fs.mkdirSync(SNAPSHOT_DIR, { recursive: true });
    }

    const collections = await db.listCollections().toArray();
    let totalDocs = 0;
    let exportedCols = 0;

    for (const c of collections) {
      // Skip system or internal temporary collections if any
      if (c.name.startsWith("system.")) continue;

      const col = db.collection(c.name);
      const count = await col.countDocuments();
      if (count === 0) continue;

      const docs = await col.find({}).toArray();
      const filePath = path.join(SNAPSHOT_DIR, `${c.name}.json`);
      fs.writeFileSync(filePath, BSON.EJSON.stringify(docs, { relaxed: false }, 2), "utf8");

      console.log(`  ✓ ${c.name}: ${docs.length} documents`);
      totalDocs += docs.length;
      exportedCols += 1;
    }

    // Write a manifest with metadata
    const manifest = {
      exportedAt: new Date().toISOString(),
      database: MONGODB_DB_NAME,
      collectionsCount: exportedCols,
      totalDocuments: totalDocs,
    };
    fs.writeFileSync(path.join(SNAPSHOT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2), "utf8");

    console.log(`\n🎉 Backup complete! Exported ${totalDocs} documents across ${exportedCols} collections to:`);
    console.log(`   ${SNAPSHOT_DIR}`);
  } catch (err) {
    console.error("❌ Backup failed:", err);
    process.exit(1);
  } finally {
    await client.close();
  }
}

backup();
