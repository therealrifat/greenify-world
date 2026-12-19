import { MongoClient } from 'mongodb';
import 'dotenv/config'

export const client = new MongoClient(process.env.MONGO_DB_CLIENT_STRING);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}


export const db= client.db('greenify-world')

// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}
