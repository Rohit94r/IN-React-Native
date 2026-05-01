import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { userController } from "../controllers/user.controller";
import { interestsSchema, locationSchema, updateMeSchema } from "../validators/user.validator";

export const userRoutes = Router();
userRoutes.use(requireAuth);
userRoutes.get("/me", userController.me);
userRoutes.put("/me", validate(updateMeSchema), userController.updateMe);
userRoutes.post("/location", validate(locationSchema), userController.location);
userRoutes.post("/interests", validate(interestsSchema), userController.interests);
