import Redis from "ioredis";
import { env } from "../config/env";
import { logger } from "./logger";

export const redis = new Redis(env.REDIS_URL, {
  maxRetriesPerRequest: 2,
  lazyConnect: true
});

redis.on("error", (error) => logger.warn({ error }, "Redis connection issue"));

export async function cacheGet<T>(key: string): Promise<T | null> {
  try {
    if (redis.status === "wait") await redis.connect();
    const raw = await redis.get(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export async function cacheSet(key: string, value: unknown, seconds: number): Promise<void> {
  try {
    if (redis.status === "wait") await redis.connect();
    await redis.set(key, JSON.stringify(value), "EX", seconds);
  } catch {
    logger.debug({ key }, "Skipping Redis cache write");
  }
}

export async function cacheDel(pattern: string): Promise<void> {
  try {
    if (redis.status === "wait") await redis.connect();
    const keys = await redis.keys(pattern);
    if (keys.length) await redis.del(keys);
  } catch {
    logger.debug({ pattern }, "Skipping Redis cache delete");
  }
}
