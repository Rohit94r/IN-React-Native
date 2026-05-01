import { Router } from "express";
import { z } from "zod";
import { asyncHandler } from "../../../lib/asyncHandler";
import { requireAuth } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { CompatibilityService } from "../services/compatibility.service";

const service = new CompatibilityService();
export const analyticsRoutes = Router();
analyticsRoutes.use(requireAuth);
analyticsRoutes.post(
  "/compatibility/:targetId",
  validate(z.object({ params: z.object({ targetId: z.string().uuid() }) })),
  asyncHandler(async (req, res) => res.json(await service.calculateAndStore(req.user!.id, req.params.targetId)))
);
