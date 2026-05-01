import { asyncHandler } from "../../../lib/asyncHandler";
import { SwipeService } from "../services/swipe.service";

const service = new SwipeService();

export const swipeController = {
  swipe: asyncHandler(async (req, res) => res.status(201).json(await service.swipe(req.user!.id, req.body.targetId, req.body.action)))
};
