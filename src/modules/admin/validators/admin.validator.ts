import { KycStatus, RejectionReason } from "@prisma/client";
import { z } from "zod";

export const adminUsersSchema = z.object({
  query: z.object({
    status: z.nativeEnum(KycStatus).optional(),
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional()
  })
});

export const adminUserParamSchema = z.object({ params: z.object({ id: z.string().uuid() }) });

export const rejectSchema = adminUserParamSchema.extend({
  body: z.object({
    reason: z.nativeEnum(RejectionReason),
    remarks: z.string().max(500).optional()
  })
});

export const approveSchema = adminUserParamSchema.extend({
  body: z.object({ remarks: z.string().max(500).optional() }).optional()
});
