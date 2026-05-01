import { Gender } from "@prisma/client";
import { z } from "zod";

export const discoverySchema = z.object({
  query: z.object({
    page: z.coerce.number().optional(),
    limit: z.coerce.number().optional(),
    minAge: z.coerce.number().optional(),
    maxAge: z.coerce.number().optional(),
    distanceKm: z.coerce.number().optional(),
    gender: z.nativeEnum(Gender).optional(),
    interests: z.string().optional(),
    activeOnly: z.coerce.boolean().optional()
  })
});
