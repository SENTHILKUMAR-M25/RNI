"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cacheDelPattern = exports.cacheDel = exports.cacheSet = exports.cacheGet = exports.connectRedis = exports.getRedisClient = exports.isRedisAvailable = void 0;
const ioredis_1 = __importDefault(require("ioredis"));
const logger_1 = require("../utils/logger");
const constants_1 = require("./constants");
let redisClient = null;
let redisAvailable = false;
const isRedisAvailable = () => redisAvailable;
exports.isRedisAvailable = isRedisAvailable;
const getRedisClient = () => {
    return redisClient;
};
exports.getRedisClient = getRedisClient;
const connectRedis = async () => {
    return new Promise((resolve) => {
        redisClient = new ioredis_1.default({
            host: constants_1.REDIS_HOST,
            port: constants_1.REDIS_PORT,
            password: constants_1.REDIS_PASSWORD || undefined,
            maxRetriesPerRequest: 3,
            connectTimeout: 5000,
            retryStrategy(times) {
                if (times > 3) {
                    logger_1.logger.warn("Redis unavailable. Running without cache.");
                    return null;
                }
                return Math.min(times * 200, 2000);
            },
        });
        redisClient.on("connect", () => {
            redisAvailable = true;
            logger_1.logger.info("Redis connected successfully");
            resolve();
        });
        redisClient.on("error", (err) => {
            if (redisAvailable) {
                logger_1.logger.warn("Redis connection lost:", err.message);
            }
            redisAvailable = false;
        });
        redisClient.on("close", () => {
            redisAvailable = false;
        });
        setTimeout(() => {
            if (!redisAvailable) {
                logger_1.logger.warn("Redis connection timeout. Running without cache.");
                resolve();
            }
        }, 6000);
    });
};
exports.connectRedis = connectRedis;
const cacheGet = async (key) => {
    if (!redisAvailable || !redisClient)
        return null;
    try {
        return await redisClient.get(key);
    }
    catch {
        return null;
    }
};
exports.cacheGet = cacheGet;
const cacheSet = async (key, value, ttlSeconds) => {
    if (!redisAvailable || !redisClient)
        return;
    try {
        if (ttlSeconds) {
            await redisClient.setex(key, ttlSeconds, value);
        }
        else {
            await redisClient.set(key, value);
        }
    }
    catch {
        // silent fail
    }
};
exports.cacheSet = cacheSet;
const cacheDel = async (key) => {
    if (!redisAvailable || !redisClient)
        return;
    try {
        await redisClient.del(key);
    }
    catch {
        // silent fail
    }
};
exports.cacheDel = cacheDel;
const cacheDelPattern = async (pattern) => {
    if (!redisAvailable || !redisClient)
        return;
    try {
        const keys = await redisClient.keys(pattern);
        if (keys.length > 0) {
            await redisClient.del(...keys);
        }
    }
    catch {
        // silent fail
    }
};
exports.cacheDelPattern = cacheDelPattern;
//# sourceMappingURL=redis.js.map