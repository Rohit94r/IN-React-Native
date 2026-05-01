import { ReportReason } from "@prisma/client";
import { AppError } from "../../../lib/errors";
import { prisma } from "../../../lib/prisma";

export class ReportService {
  async report(reporterId: string, reportedId: string, reason: ReportReason, details?: string, evidenceUrl?: string) {
    if (reporterId === reportedId) throw new AppError(400, "Cannot report yourself", "SELF_REPORT");
    const report = await prisma.report.create({ data: { reporterId, reportedId, reason, details, evidenceUrl } });
    const openCount = await prisma.report.count({ where: { reportedId, status: { in: ["OPEN", "UNDER_REVIEW"] } } });
    if (openCount >= 5) {
      await prisma.user.update({ where: { id: reportedId }, data: { isDiscoverable: false } });
    }
    return { report, autoHidden: openCount >= 5 };
  }

  async block(blockerId: string, blockedId: string) {
    if (blockerId === blockedId) throw new AppError(400, "Cannot block yourself", "SELF_BLOCK");
    return prisma.block.upsert({
      where: { blockerId_blockedId: { blockerId, blockedId } },
      update: {},
      create: { blockerId, blockedId }
    });
  }

  appeal(userId: string, message: string) {
    return prisma.moderationLog.create({ data: { adminId: userId, userId, action: "BAN_APPEAL", remarks: message } });
  }
}
