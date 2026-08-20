import Redis from "ioredis";
export declare const isRedisAvailable: () => boolean;
export declare const getRedisClient: () => Redis | null;
export declare const connectRedis: () => Promise<void>;
export declare const cacheGet: (key: string) => Promise<string | null>;
export declare const cacheSet: (key: string, value: string, ttlSeconds?: number) => Promise<void>;
export declare const cacheDel: (key: string) => Promise<void>;
export declare const cacheDelPattern: (pattern: string) => Promise<void>;
//# sourceMappingURL=redis.d.ts.map