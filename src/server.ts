import app from "./app";
import { prisma } from "./config/db";
import { redisClient } from "./config/redis";

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await prisma.$connect();
    await redisClient.connect();

    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}

start();
