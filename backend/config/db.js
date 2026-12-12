import mongoose from "mongoose";
import { env } from "./env.js";

export function connectDatabase() {
  return mongoose.connect(env.mongoUri)
    .then(() => console.log("MongoDB connected"));
}
