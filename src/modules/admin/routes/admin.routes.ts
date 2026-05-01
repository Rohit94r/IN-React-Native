import { Role } from "@prisma/client";
import { Router } from "express";
import { requireAuth, requireRole } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { adminController } from "../controllers/admin.controller";
import { adminUserParamSchema, adminUsersSchema, approveSchema, rejectSchema } from "../validators/admin.validator";

export const adminRoutes = Router();
adminRoutes.use(requireAuth, requireRole(Role.ADMIN));
adminRoutes.get("/users", validate(adminUsersSchema), adminController.listUsers);
adminRoutes.get("/users/:id", validate(adminUserParamSchema), adminController.getUser);
adminRoutes.post("/users/:id/approve", validate(approveSchema), adminController.approve);
adminRoutes.post("/users/:id/reject", validate(rejectSchema), adminController.reject);
