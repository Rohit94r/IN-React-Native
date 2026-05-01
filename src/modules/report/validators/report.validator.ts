import { ReportReason } from "@prisma/client";
import { z } from "zod";

export const reportSchema = z.object({
  body: z.object({
    reportedId: z.string().uuid(),
    reason: z.nativeEnum(ReportReason),
    details: z.string().max(1000).optional(),
    evidenceUrl: z.string().url().optional()
  })
});

export const blockSchema = z.object({
  body: z.object({ blockedId: z.string().uuid() })
});
