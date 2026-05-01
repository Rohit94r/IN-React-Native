import { KycStatus, RejectionReason } from "@prisma/client";
import { notFound } from "../../../lib/errors";
import { pagination } from "../../../lib/pagination";
import { prisma } from "../../../lib/prisma";
import { NotificationService } from "../../notification/services/notification.service";
import { UserService } from "../../user/services/user.service";

export class AdminService {
  constructor(private notifications = new NotificationService(), private users = new UserService()) {}

  listUsers(query: any) {
    const { skip, limit, page } = pagination(query);
    return prisma.user
      .findMany({
        where: { kycStatus: query.status as KycStatus | undefined },
        include: { media: true },
        skip,
        take: limit,
        orderBy: { createdAt: "desc" }
      })
      .then((data) => ({ page, limit, data }));
  }

  async getUser(id: string) {
    const user = await prisma.user.findUnique({ where: { id }, include: { media: true, reportsReceived: true } });
    if (!user) throw notFound("User");
    return user;
  }

  async approve(adminId: string, userId: string, remarks?: string) {
    const user = await prisma.user.update({ where: { id: userId }, data: { kycStatus: "APPROVED" } });
    await this.users.refreshProfileFlags(userId);
    await prisma.moderationLog.create({ data: { adminId, userId, action: "KYC_APPROVED", remarks } });
    await this.notifications.send(userId, "KYC_UPDATE", "KYC approved", "Your profile verification is approved");
    return user;
  }

  async reject(adminId: string, userId: string, reason: RejectionReason, remarks?: string) {
    const user = await prisma.user.update({ where: { id: userId }, data: { kycStatus: "REJECTED", isDiscoverable: false } });
    await prisma.moderationLog.create({ data: { adminId, userId, action: "KYC_REJECTED", rejectionReason: reason, remarks } });
    await this.notifications.send(userId, "KYC_UPDATE", "KYC rejected", remarks ?? "Please upload a new verification video");
    return user;
  }
}
