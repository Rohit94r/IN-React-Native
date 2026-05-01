import { MediaType, PrismaClient } from "@prisma/client";
import { prisma } from "../../../lib/prisma";

export class MediaRepository {
  constructor(private db: PrismaClient = prisma) {}

  countPhotos(userId: string) {
    return this.db.media.count({ where: { userId, type: "PHOTO" } });
  }

  create(input: { userId: string; type: MediaType; url: string; key: string; mimeType: string; sizeBytes: number; isPrimary?: boolean }) {
    return this.db.media.create({ data: input });
  }

  updateKycStatus(userId: string) {
    return this.db.user.update({ where: { id: userId }, data: { kycStatus: "UNDER_REVIEW", isDiscoverable: false } });
  }
}
