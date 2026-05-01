import { Prisma, PrismaClient } from "@prisma/client";
import { prisma } from "../../../lib/prisma";

export class DiscoveryRepository {
  constructor(private db: PrismaClient = prisma) {}

  viewer(id: string) {
    return this.db.user.findUnique({ where: { id } });
  }

  async swipedIds(userId: string) {
    const rows = await this.db.swipe.findMany({ where: { swiperId: userId }, select: { targetId: true } });
    return rows.map((row) => row.targetId);
  }

  candidates(where: Prisma.UserWhereInput, skip: number, take: number) {
    return this.db.user.findMany({
      where,
      include: { media: { where: { type: "PHOTO" }, take: 3 } },
      skip,
      take,
      orderBy: [{ isBoosted: "desc" }, { lastSeenAt: "desc" }, { createdAt: "desc" }]
    });
  }
}
