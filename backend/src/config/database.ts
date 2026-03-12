import mongoose from "mongoose";
import { env } from "./env";

const CONNECTED = 1;

export async function connectDB(): Promise<typeof mongoose> {
    if (mongoose.connection.readyState === CONNECTED) {
        return mongoose;
    }
    return mongoose.connect(env.MONGODB_URI);
}
