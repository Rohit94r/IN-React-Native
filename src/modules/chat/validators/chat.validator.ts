import { z } from "zod";

export const sendMessageSchema = z.object({
  body: z.object({
    receiverId: z.string().uuid(),
    body: z.string().min(1).max(4000)
  })
});

export const userParamSchema = z.object({ params: z.object({ userId: z.string().uuid() }) });
