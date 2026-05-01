import { PrismaClient, Role } from "@prisma/client";
import { prisma } from "../../../lib/prisma";

export class AuthRepository {
  constructor(private db: PrismaClient = prisma) {}

  upsertFirebaseUser(input: { firebaseUid: string; email?: string; phone?: string; name?: string; role?: Role }) {
    return this.db.user.upsert({
      where: { firebaseUid: input.firebaseUid },
      update: {
        email: input.email,
        phone: input.phone,
        name: input.name,
        lastLoginAt: new Date()
      },
      create: {
        firebaseUid: input.firebaseUid,
        email: input.email,
        phone: input.phone,
        name: input.name,
        role: input.role ?? "USER",
        lastLoginAt: new Date()
      }
    });
  }

  findUser(id: string) {
    return this.db.user.findUnique({ where: { id } });
  }

  upsertDevice(userId: string, fcmToken?: string, platform = "unknown") {
    if (!fcmToken) return null;
    return this.db.userDevice.upsert({
      where: { fcmToken },
      update: { userId, platform },
      create: { userId, fcmToken, platform }
    });
  }
}
