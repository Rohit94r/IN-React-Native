import { z } from "zod";
import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { reportController } from "../controllers/report.controller";
import { blockSchema, reportSchema } from "../validators/report.validator";

export const reportRoutes = Router();
reportRoutes.use(requireAuth);
reportRoutes.post("/report", validate(reportSchema), reportController.report);
reportRoutes.post("/block", validate(blockSchema), reportController.block);
reportRoutes.post("/appeal", validate(z.object({ body: z.object({ message: z.string().min(10).max(1000) }) })), reportController.appeal);
