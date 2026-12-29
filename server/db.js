import { MongoClient } from 'mongodb';

let cachedClient = null;
let cachedDb = null;

export async function getMongoDb(uri) {
  const mongoUri = (uri || process.env.MONGODB_URI || '').trim();
  if (!mongoUri) {
    return null;
  }

  if (cachedDb) {
    return cachedDb;
  }

  if (!cachedClient) {
    cachedClient = new MongoClient(mongoUri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000
    });
  }

  await cachedClient.connect();
  // Uses the database specified in the connection URI (e.g. "certificate")
  cachedDb = cachedClient.db();
  return cachedDb;
}
