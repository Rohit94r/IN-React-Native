import { z } from "zod";

export const firebaseAuthSchema = z.object({
  body: z.object({
    idToken: z.string().min(10),
    fcmToken: z.string().optional(),
    platform: z.string().optional()
  })
});

export const refreshSchema = z.object({
  body: z.object({
    refreshToken: z.string().min(20)
  })
});
