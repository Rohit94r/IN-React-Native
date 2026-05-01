import { Gender } from "@prisma/client";
import { z } from "zod";

export const updateMeSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    dob: z.coerce.date().optional(),
    gender: z.nativeEnum(Gender).optional(),
    interestedIn: z.array(z.nativeEnum(Gender)).optional(),
    bio: z.string().max(500).optional(),
    goals: z.array(z.string()).max(10).optional()
  })
});

export const locationSchema = z.object({
  body: z.object({
    latitude: z.number().min(-90).max(90),
    longitude: z.number().min(-180).max(180),
    city: z.string().optional(),
    country: z.string().optional()
  })
});

export const interestsSchema = z.object({
  body: z.object({
    interests: z.array(z.string().min(1)).min(1).max(30)
  })
});
