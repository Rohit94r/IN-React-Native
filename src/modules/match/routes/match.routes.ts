import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { asyncHandler } from "../../../lib/asyncHandler";
import { prisma } from "../../../lib/prisma";

export const matchRoutes = Router();
matchRoutes.use(requireAuth);
matchRoutes.get(
  "/",
  asyncHandler(async (req, res) => {
    const matches = await prisma.match.findMany({
      where: { status: "ACTIVE", OR: [{ userAId: req.user!.id }, { userBId: req.user!.id }] },
      include: { userA: true, userB: true },
      orderBy: { createdAt: "desc" }
    });
    res.json(matches);
  })
);
