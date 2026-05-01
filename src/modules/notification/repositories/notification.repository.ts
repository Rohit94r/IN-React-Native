import { NotificationType, PrismaClient } from "@prisma/client";
import { prisma } from "../../../lib/prisma";

export class NotificationRepository {
  constructor(private db: PrismaClient = prisma) {}

  async deviceTokens(userId: string) {
    const devices = await this.db.userDevice.findMany({ where: { userId } });
    return devices.map((device) => device.fcmToken);
  }

  log(userId: string, type: NotificationType, title: string, body: string, data?: object, sentAt?: Date) {
    return this.db.notificationLog.create({ data: { userId, type, title, body, data: data ?? {}, sentAt } });
  }
}
