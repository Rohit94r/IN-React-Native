import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { swipeController } from "../controllers/swipe.controller";
import { swipeSchema } from "../validators/swipe.validator";

export const swipeRoutes = Router();
swipeRoutes.use(requireAuth);
swipeRoutes.post("/", validate(swipeSchema), swipeController.swipe);
