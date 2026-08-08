import { MongoClient, type Db } from "mongodb";

const ATLAS_SHARDS = [
  "ac-ahw85ho-shard-00-00.rabuu7e.mongodb.net:27017",
  "ac-ahw85ho-shard-00-01.rabuu7e.mongodb.net:27017",
  "ac-ahw85ho-shard-00-02.rabuu7e.mongodb.net:27017",
];

const options = {
  serverSelectionTimeoutMS: 12000,
};

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function getMongoCredentials(): string {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new Error("MONGODB_URI is not set in .env.local");
  }

  if (uri.startsWith("mongodb+srv://")) {
    throw new Error(
      "mongodb+srv URIs fail on Windows Node.js. Use a standard mongodb:// URI in .env.local"
    );
  }

  const match = uri.match(/^mongodb:\/\/([^@]+)@/);
  if (!match) {
    throw new Error("Invalid MONGODB_URI format");
  }

  return match[1];
}

function buildShardUri(credentials: string, host: string): string {
  return `mongodb://${credentials}@${host}/?ssl=true&directConnection=true&authSource=admin&retryWrites=true&w=majority`;
}

async function connectToWritableShard(): Promise<MongoClient> {
  const credentials = getMongoCredentials();
  const errors: string[] = [];

  for (const host of ATLAS_SHARDS) {
    try {
      const client = await MongoClient.connect(
        buildShardUri(credentials, host),
        options
      );
      const hello = await client.db("admin").command({ hello: 1 });

      if (hello.isWritablePrimary) {
        return client;
      }

      await client.close();
      errors.push(`${host}: not primary`);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "connection failed";
      errors.push(`${host}: ${message}`);
    }
  }

  throw new Error(
    `Could not connect to a writable MongoDB primary. ${errors.join(" | ")}`
  );
}

function invalidateClient() {
  if (process.env.NODE_ENV === "development") {
    global._mongoClientPromise = undefined;
  }
}

function getClientPromise(): Promise<MongoClient> {
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      global._mongoClientPromise = connectToWritableShard().catch((error) => {
        global._mongoClientPromise = undefined;
        throw error;
      });
    }
    return global._mongoClientPromise;
  }

  return connectToWritableShard();
}

export function isNotPrimaryError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: number }).code === 10107
  );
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
  try {
    const db = await getDb();
    return await operation(db);
  } catch (error) {
    if (isNotPrimaryError(error)) {
      invalidateClient();
      const db = await getDb();
      return await operation(db);
    }
    throw error;
  }
}
