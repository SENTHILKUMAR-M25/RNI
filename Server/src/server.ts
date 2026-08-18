import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { logger } from "./utils/logger";
import { connectRedis } from "./config/redis";

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  try {
    await connectRedis();

    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
}

process.on("unhandledRejection", (err: Error) => {
  logger.error("UNHANDLED REJECTION:", err.message);
  process.exit(1);
});

process.on("uncaughtException", (err: Error) => {
  logger.error("UNCAUGHT EXCEPTION:", err.message);
  process.exit(1);
});

bootstrap();
