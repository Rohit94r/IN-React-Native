import { PrismaClient } from "@prisma/client";
import { prisma } from "../../../lib/prisma";

export class ChatRepository {
  constructor(private db: PrismaClient = prisma) {}

  async activeMatch(a: string, b: string) {
    const [userAId, userBId] = [a, b].sort();
    return this.db.match.findUnique({ where: { userAId_userBId: { userAId, userBId } } });
  }

  async isBlocked(a: string, b: string) {
    return Boolean(
      await this.db.block.findFirst({
        where: { OR: [{ blockerId: a, blockedId: b }, { blockerId: b, blockedId: a }] }
      })
    );
  }

  createMessage(matchId: string, senderId: string, receiverId: string, body: string) {
    return this.db.message.create({ data: { matchId, senderId, receiverId, body } });
  }

  messages(matchId: string, take = 50, skip = 0) {
    return this.db.message.findMany({ where: { matchId }, orderBy: { createdAt: "desc" }, take, skip });
  }

  conversations(userId: string) {
    return this.db.match.findMany({
      where: { status: "ACTIVE", OR: [{ userAId: userId }, { userBId: userId }] },
      include: { userA: true, userB: true, messages: { orderBy: { createdAt: "desc" }, take: 1 } },
      orderBy: { updatedAt: "desc" }
    });
  }

  markRead(matchId: string, receiverId: string) {
    return this.db.message.updateMany({ where: { matchId, receiverId, readAt: null }, data: { readAt: new Date() } });
  }
}
