import { SwipeAction } from "@prisma/client";
import { AppError, notFound } from "../../../lib/errors";
import { MatchRepository } from "../../match/repositories/match.repository";
import { NotificationService } from "../../notification/services/notification.service";
import { SwipeRepository } from "../repositories/swipe.repository";

export class SwipeService {
  constructor(
    private repo = new SwipeRepository(),
    private matches = new MatchRepository(),
    private notifications = new NotificationService()
  ) {}

  async swipe(swiperId: string, targetId: string, action: SwipeAction) {
    if (swiperId === targetId) throw new AppError(400, "Cannot swipe yourself", "SELF_SWIPE");
    const target = await this.repo.findUser(targetId);
    if (!target) throw notFound("Target user");
    const existing = await this.repo.existing(swiperId, targetId);
    if (existing) throw new AppError(409, "Duplicate swipe", "DUPLICATE_SWIPE");
    const swipe = await this.repo.create(swiperId, targetId, action);
    let match = null;
    if (action === "LIKE") {
      await this.notifications.send(targetId, "LIKE", "New like", "Someone liked your profile", { swiperId });
      const reciprocal = await this.repo.reciprocalLike(swiperId, targetId);
      if (reciprocal?.action === "LIKE") {
        match = await this.matches.create(swiperId, targetId);
        await Promise.all([
          this.notifications.send(swiperId, "NEW_MATCH", "It is a match", "You have a new match", { matchId: match.id }),
          this.notifications.send(targetId, "NEW_MATCH", "It is a match", "You have a new match", { matchId: match.id })
        ]);
      }
    }
    return { swipe, match };
  }
}
