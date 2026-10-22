import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { MongoClient, BSON } from "mongodb";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SNAPSHOT_DIR = path.join(__dirname, "..", "data", "store-snapshot");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME || "storify";
const shouldDrop = process.argv.includes("--drop") || process.argv.includes("--force");

export async function restoreDatabase({ silent = false, forceDrop = shouldDrop } = {}) {
  if (!fs.existsSync(SNAPSHOT_DIR)) {
    if (!silent) {
      console.warn(`⚠️ Snapshot directory not found at: ${SNAPSHOT_DIR}`);
    }
    return false;
  }

  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });

  try {
    await client.connect();
    const db = client.db(MONGODB_DB_NAME);

    if (!silent) {
      console.log(`📦 Restoring store database to: ${MONGODB_URI}/${MONGODB_DB_NAME}`);
      if (forceDrop) {
        console.log(`   (Cleaning existing collections before import)`);
      }
    }

    const files = fs.readdirSync(SNAPSHOT_DIR).filter((f) => f.endsWith(".json") && f !== "manifest.json");

    let restoredCols = 0;
    let totalDocs = 0;

    for (const file of files) {
      const colName = file.replace(/\.json$/, "");
      const filePath = path.join(SNAPSHOT_DIR, file);
      const raw = fs.readFileSync(filePath, "utf8");
      const docs = BSON.EJSON.parse(raw);

      if (!Array.isArray(docs) || docs.length === 0) continue;

      const col = db.collection(colName);
      const existingCount = await col.countDocuments();

      if (existingCount > 0) {
        if (forceDrop) {
          await col.deleteMany({});
        } else {
          // If already populated and not force dropping, skip
          continue;
        }
      }

      await col.insertMany(docs, { ordered: false });
      totalDocs += docs.length;
      restoredCols += 1;
      if (!silent) {
        console.log(`  ✓ Restored ${colName} (${docs.length} documents)`);
      }
    }

    if (!silent) {
      console.log(`\n🎉 Store restore complete!`);
      console.log(`   • ${restoredCols} collections populated (${totalDocs} documents)`);
      console.log(`   • Admin login: admin@storify.com / Admin@123`);
    }

    return true;
  } catch (err) {
    if (!silent) {
      console.error("❌ Restore failed:", err.message);
    }
    throw err;
  } finally {
    await client.close();
  }
}

// Run standalone if called directly
const isDirectCall = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(__filename);
if (isDirectCall) {
  restoreDatabase().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
