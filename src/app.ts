import compression from "compression";
import cors from "cors";
import express, { raw } from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env";
import { swaggerSpec } from "./docs/swagger";
import { errorHandler } from "./middleware/error";
import { apiRateLimiter } from "./middleware/rateLimit";
import { adminRoutes } from "./modules/admin/routes/admin.routes";
import { analyticsRoutes } from "./modules/analytics/routes/analytics.routes";
import { authRoutes } from "./modules/auth/routes/auth.routes";
import { chatRoutes } from "./modules/chat/routes/chat.routes";
import { discoveryRoutes } from "./modules/discovery/routes/discovery.routes";
import { kycRoutes } from "./modules/kyc/routes/kyc.routes";
import { matchRoutes } from "./modules/match/routes/match.routes";
import { mediaRoutes } from "./modules/media/routes/media.routes";
import { notificationRoutes } from "./modules/notification/routes/notification.routes";
import { reportRoutes } from "./modules/report/routes/report.routes";
import { subscriptionRoutes } from "./modules/subscription/routes/subscription.routes";
import { subscriptionController } from "./modules/subscription/controllers/subscription.controller";
import { swipeRoutes } from "./modules/swipe/routes/swipe.routes";
import { favoriteRoutes } from "./modules/user/routes/favorite.routes";
import { userRoutes } from "./modules/user/routes/user.routes";
import { logger } from "./lib/logger";

export function createApp() {
  const app = express();
  app.set("trust proxy", 1);
  app.use(helmet({ contentSecurityPolicy: env.NODE_ENV === "production" ? undefined : false }));
  app.use(cors({ origin: env.APP_ORIGIN, credentials: true }));
  app.use(compression());
  app.use(pinoHttp({ logger }));
  app.use(apiRateLimiter);
  app.post("/subscriptions/webhook", raw({ type: "application/json" }), subscriptionController.webhook);
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  app.get("/health", (_req, res) => res.json({ ok: true, uptime: process.uptime() }));
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  app.use("/auth", authRoutes);
  app.use("/users", userRoutes);
  app.use("/users", favoriteRoutes);
  app.use("/media", mediaRoutes);
  app.use("/kyc", kycRoutes);
  app.use("/discovery", discoveryRoutes);
  app.use("/swipe", swipeRoutes);
  app.use("/matches", matchRoutes);
  app.use("/chat", chatRoutes);
  app.use("/admin", adminRoutes);
  app.use("/notifications", notificationRoutes);
  app.use("/subscriptions", subscriptionRoutes);
  app.use("/", reportRoutes);
  app.use("/analytics", analyticsRoutes);

  app.use(errorHandler);
  return app;
}
