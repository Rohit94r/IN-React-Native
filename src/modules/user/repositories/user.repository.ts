import { Prisma, PrismaClient } from "@prisma/client";
import { prisma } from "../../../lib/prisma";

export class UserRepository {
  constructor(private db: PrismaClient = prisma) {}

  findById(id: string) {
    return this.db.user.findUnique({
      where: { id },
      include: { media: { where: { type: "PHOTO" }, orderBy: { createdAt: "asc" } } }
    });
  }

  update(id: string, data: Prisma.UserUpdateInput) {
    return this.db.user.update({ where: { id }, data });
  }

  countPhotos(id: string) {
    return this.db.media.count({ where: { userId: id, type: "PHOTO" } });
  }
}
