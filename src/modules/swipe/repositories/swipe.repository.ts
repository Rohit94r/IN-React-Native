import { PrismaClient, SwipeAction } from "@prisma/client";
import { prisma } from "../../../lib/prisma";

export class SwipeRepository {
  constructor(private db: PrismaClient = prisma) {}

  findUser(id: string) {
    return this.db.user.findUnique({ where: { id } });
  }

  existing(swiperId: string, targetId: string) {
    return this.db.swipe.findUnique({ where: { swiperId_targetId: { swiperId, targetId } } });
  }

  reciprocalLike(swiperId: string, targetId: string) {
    return this.db.swipe.findUnique({ where: { swiperId_targetId: { swiperId: targetId, targetId: swiperId } } });
  }

  create(swiperId: string, targetId: string, action: SwipeAction) {
    return this.db.swipe.create({ data: { swiperId, targetId, action } });
  }
}
