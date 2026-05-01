import crypto from "crypto";
import Razorpay from "razorpay";
import { SubscriptionTier } from "@prisma/client";
import { env } from "../../../config/env";
import { AppError } from "../../../lib/errors";
import { prisma } from "../../../lib/prisma";

const prices: Record<SubscriptionTier, number> = { FREE: 0, PREMIUM: 49900, ELITE: 99900 };

export class SubscriptionService {
  private razorpay =
    env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET
      ? new Razorpay({ key_id: env.RAZORPAY_KEY_ID, key_secret: env.RAZORPAY_KEY_SECRET })
      : null;

  plans() {
    return [
      { tier: "FREE", priceInr: 0, features: ["Basic discovery", "Limited likes"] },
      { tier: "PREMIUM", priceInr: 499, features: ["Advanced filters", "See likes", "More favorites"] },
      { tier: "ELITE", priceInr: 999, features: ["Boosts", "Priority ranking", "Elite filters"] }
    ];
  }

  async createOrder(userId: string, tier: SubscriptionTier) {
    const amount = prices[tier];
    if (!this.razorpay) {
      if (env.NODE_ENV === "production") throw new AppError(500, "Razorpay is not configured", "PAYMENT_UNAVAILABLE");
      const payment = await prisma.paymentLog.create({ data: { amountInr: amount / 100, status: "CREATED", rawPayload: { tier, dev: true } } });
      return { id: `order_dev_${payment.id}`, amount, currency: "INR", userId, tier };
    }
    const order = await this.razorpay.orders.create({ amount, currency: "INR", receipt: `${userId}_${tier}_${Date.now()}` });
    await prisma.paymentLog.create({ data: { razorpayOrderId: order.id, amountInr: amount / 100, rawPayload: order as any } });
    return order;
  }

  async webhook(signature: string | undefined, rawBody: Buffer) {
    if (!env.RAZORPAY_WEBHOOK_SECRET || !signature) throw new AppError(401, "Missing webhook signature", "INVALID_SIGNATURE");
    const expected = crypto.createHmac("sha256", env.RAZORPAY_WEBHOOK_SECRET).update(rawBody).digest("hex");
    if (expected !== signature) throw new AppError(401, "Invalid webhook signature", "INVALID_SIGNATURE");
    const event = JSON.parse(rawBody.toString());
    await prisma.paymentLog.create({ data: { amountInr: 0, status: "PAID", rawPayload: event } });
    return { received: true };
  }
}
