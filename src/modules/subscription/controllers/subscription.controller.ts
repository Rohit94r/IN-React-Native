import { asyncHandler } from "../../../lib/asyncHandler";
import { SubscriptionService } from "../services/subscription.service";

const service = new SubscriptionService();

export const subscriptionController = {
  plans: asyncHandler(async (_req, res) => res.json(await service.plans())),
  order: asyncHandler(async (req, res) => res.status(201).json(await service.createOrder(req.user!.id, req.body.tier))),
  webhook: asyncHandler(async (req, res) => res.json(await service.webhook(req.headers["x-razorpay-signature"] as string | undefined, req.body)))
};
