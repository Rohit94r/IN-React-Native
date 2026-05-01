import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { discoveryController } from "../controllers/discovery.controller";
import { discoverySchema } from "../validators/discovery.validator";

export const discoveryRoutes = Router();
discoveryRoutes.use(requireAuth);
discoveryRoutes.get("/", validate(discoverySchema), discoveryController.list);
