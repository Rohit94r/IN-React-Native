import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { asyncHandler } from "../../../lib/asyncHandler";
import { prisma } from "../../../lib/prisma";

export const notificationRoutes = Router();
notificationRoutes.use(requireAuth);
notificationRoutes.get(
  "/logs",
  asyncHandler(async (req, res) => {
    const logs = await prisma.notificationLog.findMany({
      where: { userId: req.user!.id },
      orderBy: { createdAt: "desc" },
      take: 50
    });
    res.json(logs);
  })
);
