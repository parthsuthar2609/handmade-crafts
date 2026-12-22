/**
 * Copy the built-in catalogue (src/data/products.ts) into MongoDB.
 *
 *   npm run db:seed                    add missing products; existing ones are left alone
 *   npm run db:seed -- --overwrite     also reset existing products to the values in the file
 */
import mongoose from "mongoose";
import { products } from "../src/data/products.ts";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error(`MONGODB_URI is not set in .env.local. Nothing was written (${products.length} products ready).`);
  process.exit(1);
}

const operator = process.argv.includes("--overwrite") ? "$set" : "$setOnInsert";

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  const collection = mongoose.connection.collection("products");
  await collection.createIndex({ id: 1 }, { unique: true });
  await collection.createIndex({ slug: 1 }, { unique: true });
  const result = await collection.bulkWrite(
    products.map((product) => ({
      updateOne: {
        filter: { id: product.id },
        update: { [operator]: JSON.parse(JSON.stringify(product)) },
        upsert: true,
      },
    })),
  );
  console.log(`Added ${result.upsertedCount}, updated ${result.modifiedCount}, total in file ${products.length}.`);
} finally {
  await mongoose.disconnect();
}
