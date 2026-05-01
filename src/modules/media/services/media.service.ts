import { MediaType } from "@prisma/client";
import { AppError } from "../../../lib/errors";
import { UserService } from "../../user/services/user.service";
import { MediaRepository } from "../repositories/media.repository";
import { R2Service } from "./r2.service";

export class MediaService {
  constructor(
    private repo = new MediaRepository(),
    private r2 = new R2Service(),
    private users = new UserService()
  ) {}

  async uploadPhoto(userId: string, file?: Express.Multer.File) {
    if (!file) throw new AppError(400, "Photo is required", "FILE_REQUIRED");
    if (!file.mimetype.startsWith("image/")) throw new AppError(400, "Only images are allowed", "INVALID_FILE");
    const count = await this.repo.countPhotos(userId);
    if (count >= 9) throw new AppError(400, "Maximum 9 photos allowed", "PHOTO_LIMIT");
    const stored = await this.r2.upload(file.buffer, file.mimetype, `users/${userId}/photos`);
    const media = await this.repo.create({
      userId,
      type: MediaType.PHOTO,
      url: stored.url,
      key: stored.key,
      mimeType: file.mimetype,
      sizeBytes: file.size,
      isPrimary: count === 0
    });
    await this.users.refreshProfileFlags(userId);
    return media;
  }

  async uploadKyc(userId: string, file?: Express.Multer.File) {
    if (!file) throw new AppError(400, "KYC video is required", "FILE_REQUIRED");
    if (!file.mimetype.startsWith("video/")) throw new AppError(400, "Only videos are allowed", "INVALID_FILE");
    const stored = await this.r2.upload(file.buffer, file.mimetype, `users/${userId}/kyc`);
    const media = await this.repo.create({
      userId,
      type: MediaType.KYC_VIDEO,
      url: stored.url,
      key: stored.key,
      mimeType: file.mimetype,
      sizeBytes: file.size
    });
    await this.repo.updateKycStatus(userId);
    return media;
  }
}
