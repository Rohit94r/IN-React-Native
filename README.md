# Social Dating Backend

Production-ready TypeScript backend for a social/dating platform with Firebase authentication, Prisma/PostgreSQL, Redis, Socket.IO chat, Cloudflare R2 media storage, moderation, notifications, safety workflows, subscriptions, ranking, and Swagger documentation.

## Quick Start

```bash
cp .env.example .env
npm install
npx prisma generate
npm run dev
```

The backend has a styled API landing page at `GET /`, and Swagger docs run at `GET /docs`.

## Deployment

- Backend: Render Web Service
- Database: Neon PostgreSQL
- Cache/rate limit: Redis Cloud
- Media: Cloudflare R2
- Push/Auth: Firebase

Set the environment variables from `.env.example`, then run:

```bash
npm run build
npm start
```
