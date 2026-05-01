import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { upload } from "../../../middleware/upload";
import { mediaController } from "../controllers/media.controller";

export const mediaRoutes = Router();
mediaRoutes.use(requireAuth);
mediaRoutes.post("/upload-photo", upload.single("file"), mediaController.uploadPhoto);
mediaRoutes.post("/upload-kyc", upload.single("file"), mediaController.uploadKyc);
