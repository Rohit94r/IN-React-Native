import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { asyncHandler } from "../../../lib/asyncHandler";
import { prisma } from "../../../lib/prisma";

export const kycRoutes = Router();
kycRoutes.use(requireAuth);
kycRoutes.get(
  "/status",
  asyncHandler(async (req, res) => {
    const user = await prisma.user.findUnique({ where: { id: req.user!.id }, select: { kycStatus: true } });
    res.json(user);
  })
);
