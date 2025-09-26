import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URL as string);
}, 30000); // allow 30s for DB connect

afterAll(async () => {
  await mongoose.connection.close();
});
