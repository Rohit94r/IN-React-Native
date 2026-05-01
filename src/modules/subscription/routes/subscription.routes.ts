import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { subscriptionController } from "../controllers/subscription.controller";
import { createOrderSchema } from "../validators/subscription.validator";

export const subscriptionRoutes = Router();
subscriptionRoutes.get("/plans", subscriptionController.plans);
subscriptionRoutes.post("/orders", requireAuth, validate(createOrderSchema), subscriptionController.order);
