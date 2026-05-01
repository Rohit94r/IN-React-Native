import { SwipeAction } from "@prisma/client";
import { z } from "zod";

export const swipeSchema = z.object({
  body: z.object({
    targetId: z.string().uuid(),
    action: z.nativeEnum(SwipeAction)
  })
});
