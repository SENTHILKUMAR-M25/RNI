import Redis from "ioredis";
import { logger } from "../utils/logger";
import { REDIS_HOST, REDIS_PORT, REDIS_PASSWORD } from "./constants";

let redisClient: Redis | null = null;
let redisAvailable = false;

export const isRedisAvailable = (): boolean => redisAvailable;

export const getRedisClient = (): Redis | null => {
  return redisClient;
};

export const connectRedis = async (): Promise<void> => {
  return new Promise((resolve) => {
    redisClient = new Redis({
      host: REDIS_HOST,
      port: REDIS_PORT,
      password: REDIS_PASSWORD || undefined,
      maxRetriesPerRequest: 3,
      connectTimeout: 5000,
      retryStrategy(times: number) {
        if (times > 3) {
          logger.warn("Redis unavailable. Running without cache.");
          return null;
        }
        return Math.min(times * 200, 2000);
      },
    });

    redisClient.on("connect", () => {
      redisAvailable = true;
      logger.info("Redis connected successfully");
      resolve();
    });

    redisClient.on("error", (err: Error) => {
      if (redisAvailable) {
        logger.warn("Redis connection lost:", err.message);
      }
      redisAvailable = false;
    });

    redisClient.on("close", () => {
      redisAvailable = false;
    });

    setTimeout(() => {
      if (!redisAvailable) {
        logger.warn("Redis connection timeout. Running without cache.");
        resolve();
      }
    }, 6000);
  });
};

export const cacheGet = async (key: string): Promise<string | null> => {
  if (!redisAvailable || !redisClient) return null;
  try {
    return await redisClient.get(key);
  } catch {
    return null;
  }
};

export const cacheSet = async (key: string, value: string, ttlSeconds?: number): Promise<void> => {
  if (!redisAvailable || !redisClient) return;
  try {
    if (ttlSeconds) {
      await redisClient.setex(key, ttlSeconds, value);
    } else {
      await redisClient.set(key, value);
    }
  } catch {
    // silent fail
  }
};

export const cacheDel = async (key: string): Promise<void> => {
  if (!redisAvailable || !redisClient) return;
  try {
    await redisClient.del(key);
  } catch {
    // silent fail
  }
};

export const cacheDelPattern = async (pattern: string): Promise<void> => {
  if (!redisAvailable || !redisClient) return;
  try {
    const keys = await redisClient.keys(pattern);
    if (keys.length > 0) {
      await redisClient.del(...keys);
    }
  } catch {
    // silent fail
  }
};
