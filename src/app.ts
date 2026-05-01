import compression from "compression";
import cors from "cors";
import express, { raw } from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env";
import { swaggerSpec } from "./docs/swagger";
import { swaggerUiOptions } from "./docs/swaggerTheme";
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

const landingPageHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Social API Studio</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&display=swap" rel="stylesheet" />
    <style>
      :root {
        color-scheme: light;
        --ink: #101114;
        --muted: #596170;
        --paper: rgba(255, 255, 255, 0.82);
        --line: rgba(16, 17, 20, 0.10);
        --accent: #ff4d8d;
        --violet: #7c3aed;
        --mint: #16a085;
      }

      * { box-sizing: border-box; }

      body {
        margin: 0;
        min-height: 100vh;
        background:
          radial-gradient(circle at top left, rgba(255, 77, 141, 0.18), transparent 34rem),
          radial-gradient(circle at bottom right, rgba(22, 160, 133, 0.15), transparent 32rem),
          linear-gradient(135deg, #fff7fb 0%, #f8fbff 48%, #effaf6 100%);
        color: var(--ink);
        font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      main {
        width: min(1120px, calc(100% - 32px));
        margin: 0 auto;
        padding: 72px 0 40px;
      }

      .eyebrow {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 20px;
        color: var(--violet);
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }

      .eyebrow::before {
        content: "";
        width: 10px;
        height: 10px;
        border-radius: 999px;
        background: var(--mint);
        box-shadow: 0 0 0 6px rgba(22, 160, 133, 0.14);
      }

      h1 {
        max-width: 880px;
        margin: 0;
        font-size: clamp(42px, 7vw, 82px);
        line-height: 0.96;
        letter-spacing: 0;
      }

      p {
        max-width: 720px;
        margin: 22px 0 0;
        color: var(--muted);
        font-size: 18px;
        line-height: 1.75;
      }

      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 14px;
        margin-top: 34px;
      }

      a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 48px;
        padding: 0 20px;
        border: 1px solid var(--line);
        border-radius: 999px;
        color: var(--ink);
        background: var(--paper);
        font-weight: 800;
        text-decoration: none;
        backdrop-filter: blur(18px);
        transition: transform 160ms ease, box-shadow 160ms ease, background 160ms ease, border-color 160ms ease;
      }

      a.primary {
        border-color: transparent;
        background: var(--ink);
        color: #ffffff;
      }

      a:hover {
        transform: translateY(-3px);
        border-color: rgba(255, 77, 141, 0.42);
        box-shadow: 0 18px 38px rgba(15, 23, 42, 0.14);
      }

      a.primary:hover {
        background: var(--accent);
        box-shadow: 0 18px 38px rgba(255, 77, 141, 0.26);
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
        margin-top: 58px;
      }

      .tile {
        min-height: 148px;
        padding: 22px;
        border: 1px solid var(--line);
        border-radius: 22px;
        background: var(--paper);
        box-shadow: 0 18px 54px rgba(15, 23, 42, 0.08);
        backdrop-filter: blur(18px);
        transition: transform 160ms ease, border-color 160ms ease, box-shadow 160ms ease;
      }

      .tile:hover {
        transform: translateY(-4px);
        border-color: rgba(124, 58, 237, 0.30);
        box-shadow: 0 24px 66px rgba(15, 23, 42, 0.13);
      }

      .tile strong {
        display: block;
        margin-bottom: 10px;
        font-size: 17px;
      }

      .tile span {
        color: var(--muted);
        line-height: 1.6;
      }

      @media (max-width: 760px) {
        main { padding-top: 46px; }
        .grid { grid-template-columns: 1fr; }
        p { font-size: 16px; }
      }
    </style>
  </head>
  <body>
    <main>
      <div class="eyebrow">backend online</div>
      <h1>Social API Studio</h1>
      <p>Production backend for discovery, swipes, matches, chat, media, subscriptions, moderation, and analytics with a cleaner developer surface.</p>
      <div class="actions">
        <a class="primary" href="/docs">Open API docs</a>
        <a href="/health">Check health</a>
      </div>
      <section class="grid" aria-label="API highlights">
        <div class="tile"><strong>Real-time ready</strong><span>Socket.IO chat, notifications, and match workflows wired for live product moments.</span></div>
        <div class="tile"><strong>Safety built in</strong><span>KYC, reporting, blocking, moderation queues, and admin controls are first-class routes.</span></div>
        <div class="tile"><strong>Launch stack</strong><span>Prisma, Redis, Cloudflare R2, Firebase auth, and subscription flows in one backend.</span></div>
      </section>
    </main>
  </body>
</html>`;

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

  app.get("/", (_req, res) => res.type("html").send(landingPageHtml));
  app.get("/health", (_req, res) => res.json({ ok: true, uptime: process.uptime() }));
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions));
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
