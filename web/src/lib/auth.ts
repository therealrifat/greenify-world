import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGO_DB_CLIENT_STRING as string);
const db = client.db("greenify-world");

export const auth = betterAuth({
  emailAndPassword: { 
    enabled: true, 
  },
   user: {
    additionalFields: {
      role: {
        type: ["customer", "operator", "admin"] as const,
        input: false,
        defaultValue: "customer",
      },
      phone: {
        type: "string",
        required: true,
      },
     
    },
  },
  
  database: mongodbAdapter(db, {
    client,
  }),
});