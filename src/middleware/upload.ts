import multer from "multer";
import { AppError } from "../lib/errors";

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = ["image/jpeg", "image/png", "image/webp", "video/mp4", "video/quicktime"].includes(file.mimetype);
    if (!ok) return cb(new AppError(400, "Unsupported file type", "INVALID_FILE") as unknown as null, false);
    return cb(null, true);
  }
});
