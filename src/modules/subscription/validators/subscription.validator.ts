import { SubscriptionTier } from "@prisma/client";
import { z } from "zod";

export const createOrderSchema = z.object({
  body: z.object({ tier: z.nativeEnum(SubscriptionTier).refine((tier) => tier !== "FREE") })
});
