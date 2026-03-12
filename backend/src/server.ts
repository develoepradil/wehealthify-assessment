import "dotenv/config";
import app from "./app";
import { env } from "./config/env";
import { connectDB } from "./config/database";

async function start(): Promise<void> {
    await connectDB();
    app.listen(env.PORT, () => {
        console.log(`Server listening on http://localhost:${env.PORT}`);
    });
}

start().catch((err) => {
    console.error(err);
    process.exit(1);
});
