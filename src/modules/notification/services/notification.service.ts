import { NotificationType } from "@prisma/client";
import { sendFcm } from "../../../lib/firebase";
import { logger } from "../../../lib/logger";
import { NotificationRepository } from "../repositories/notification.repository";

export class NotificationService {
  constructor(private repo = new NotificationRepository()) {}

  async send(userId: string, type: NotificationType, title: string, body: string, data: Record<string, string> = {}) {
    const tokens = await this.repo.deviceTokens(userId);
    let sentAt: Date | undefined;
    try {
      if (tokens.length) {
        await sendFcm(tokens, { notification: { title, body }, data });
        sentAt = new Date();
      }
    } catch (error) {
      logger.warn({ error, userId, type }, "FCM send failed");
    }
    return this.repo.log(userId, type, title, body, data, sentAt);
  }
}
