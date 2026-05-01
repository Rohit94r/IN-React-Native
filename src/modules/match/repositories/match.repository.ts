import { PrismaClient } from "@prisma/client";
import { prisma } from "../../../lib/prisma";

export class MatchRepository {
  constructor(private db: PrismaClient = prisma) {}

  pair(a: string, b: string) {
    return [a, b].sort() as [string, string];
  }

  findBetween(a: string, b: string) {
    const [userAId, userBId] = this.pair(a, b);
    return this.db.match.findUnique({ where: { userAId_userBId: { userAId, userBId } } });
  }

  create(a: string, b: string) {
    const [userAId, userBId] = this.pair(a, b);
    return this.db.match.upsert({
      where: { userAId_userBId: { userAId, userBId } },
      update: { status: "ACTIVE" },
      create: { userAId, userBId }
    });
  }
}
