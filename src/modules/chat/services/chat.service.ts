import { AppError } from "../../../lib/errors";
import { NotificationService } from "../../notification/services/notification.service";
import { ChatRepository } from "../repositories/chat.repository";

export class ChatService {
  constructor(private repo = new ChatRepository(), private notifications = new NotificationService()) {}

  async ensureCanChat(senderId: string, receiverId: string) {
    const match = await this.repo.activeMatch(senderId, receiverId);
    if (!match || match.status !== "ACTIVE") throw new AppError(403, "Only matched users can chat", "MATCH_REQUIRED");
    if (await this.repo.isBlocked(senderId, receiverId)) throw new AppError(403, "Blocked users cannot chat", "BLOCKED_CHAT");
    return match;
  }

  async send(senderId: string, receiverId: string, body: string) {
    const match = await this.ensureCanChat(senderId, receiverId);
    const message = await this.repo.createMessage(match.id, senderId, receiverId, body);
    await this.notifications.send(receiverId, "NEW_MESSAGE", "New message", body.slice(0, 120), { matchId: match.id, senderId });
    return message;
  }

  async messages(userId: string, otherUserId: string, query: any) {
    const match = await this.ensureCanChat(userId, otherUserId);
    await this.repo.markRead(match.id, userId);
    const page = Math.max(Number(query.page ?? 1), 1);
    const limit = Math.min(Number(query.limit ?? 50), 100);
    return this.repo.messages(match.id, limit, (page - 1) * limit);
  }

  conversations(userId: string) {
    return this.repo.conversations(userId);
  }
}
