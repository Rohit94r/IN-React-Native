import { Router } from "express";
import { validate } from "../../../middleware/validate";
import { authController } from "../controllers/auth.controller";
import { firebaseAuthSchema, refreshSchema } from "../validators/auth.validator";

export const authRoutes = Router();

authRoutes.post("/google", validate(firebaseAuthSchema), authController.google);
authRoutes.post("/phone", validate(firebaseAuthSchema), authController.phone);
authRoutes.post("/refresh", validate(refreshSchema), authController.refresh);
