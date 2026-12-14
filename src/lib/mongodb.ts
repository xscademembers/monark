import { MongoClient, type Db } from "mongodb";

const options = {
  serverSelectionTimeoutMS: 12000,
};

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new Error("MONGODB_URI is not set in .env.local");
  }

  if (!uri.startsWith("mongodb://") && !uri.startsWith("mongodb+srv://")) {
    throw new Error(
      "MONGODB_URI must start with mongodb:// or mongodb+srv://"
    );
  }

  return uri;
}

function getClientPromise(): Promise<MongoClient> {
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = MongoClient.connect(getMongoUri(), options).catch(
        (error) => {
          global._mongoClientPromise = undefined;
          throw error;
        }
      );
    }
    return global._mongoClientPromise;
  }

  return MongoClient.connect(getMongoUri(), options);
}

export async function getDb(): Promise<Db> {
  const dbName = process.env.MONGODB_DB?.trim();
  if (!dbName) {
    throw new Error("MONGODB_DB is not set in .env.local");
  }

  const client = await getClientPromise();
  return client.db(dbName);
}

export async function withDb<T>(operation: (db: Db) => Promise<T>): Promise<T> {
  const db = await getDb();
  return operation(db);
}
