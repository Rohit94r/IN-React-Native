import http from "http";
import { env } from "./config/env";
import { createApp } from "./app";
import { logger } from "./lib/logger";
import { prisma } from "./lib/prisma";
import { redis } from "./lib/redis";
import { createSocketServer } from "./modules/chat/socket";

const app = createApp();
const server = http.createServer(app);
createSocketServer(server);

server.listen(env.PORT, () => logger.info({ port: env.PORT }, "API server listening"));

async function shutdown(signal: string) {
  logger.info({ signal }, "Shutting down");
  server.close(async () => {
    await Promise.allSettled([prisma.$disconnect(), redis.quit()]);
    process.exit(0);
  });
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
