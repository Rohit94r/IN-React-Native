import { Router } from "express";
import { z } from "zod";
import { randomUUID } from "crypto";
import { asyncHandler } from "../../../lib/asyncHandler";
import { AppError } from "../../../lib/errors";
import { prisma } from "../../../lib/prisma";
import { requireAuth } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { NotificationService } from "../../notification/services/notification.service";

const targetSchema = z.object({ body: z.object({ targetId: z.string().uuid() }) });
const wishlistSchema = z.object({ body: z.object({ title: z.string().min(1).max(80) }) });
const itemSchema = z.object({ params: z.object({ wishlistId: z.string().uuid() }), body: z.object({ targetId: z.string().uuid() }) });
const notifications = new NotificationService();

export const favoriteRoutes = Router();
favoriteRoutes.use(requireAuth);
favoriteRoutes.post(
  "/favorites",
  validate(targetSchema),
  asyncHandler(async (req, res) => {
    const count = await prisma.favorite.count({ where: { userId: req.user!.id } });
    if (count >= 100) throw new AppError(400, "Maximum 100 favorites allowed", "FAVORITE_LIMIT");
    const favorite = await prisma.favorite.upsert({
      where: { userId_targetId: { userId: req.user!.id, targetId: req.body.targetId } },
      update: {},
      create: { userId: req.user!.id, targetId: req.body.targetId }
    });
    await notifications.send(req.body.targetId, "FAVORITE", "Added to favorites", "Someone favorited your profile", { userId: req.user!.id });
    res.status(201).json(favorite);
  })
);
favoriteRoutes.delete(
  "/favorites/:targetId",
  validate(z.object({ params: z.object({ targetId: z.string().uuid() }) })),
  asyncHandler(async (req, res) => {
    await prisma.favorite.deleteMany({ where: { userId: req.user!.id, targetId: req.params.targetId } });
    res.status(204).send();
  })
);
favoriteRoutes.post(
  "/wishlists",
  validate(wishlistSchema),
  asyncHandler(async (req, res) => {
    const wishlist = await prisma.wishlist.create({ data: { userId: req.user!.id, title: req.body.title, shareSlug: randomUUID() } });
    res.status(201).json({ ...wishlist, shareUrl: `/wishlists/share/${wishlist.shareSlug}` });
  })
);
favoriteRoutes.post(
  "/wishlists/:wishlistId/items",
  validate(itemSchema),
  asyncHandler(async (req, res) => {
    res.status(201).json(
      await prisma.wishlistItem.upsert({
        where: { wishlistId_targetId: { wishlistId: req.params.wishlistId, targetId: req.body.targetId } },
        update: {},
        create: { wishlistId: req.params.wishlistId, targetId: req.body.targetId }
      })
    );
  })
);
