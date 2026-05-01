import { Prisma } from "@prisma/client";
import { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../lib/errors";
import { logger } from "../lib/logger";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({ error: "VALIDATION_ERROR", details: error.flatten() });
  }
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({ error: error.code, message: error.message });
  }
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    return res.status(409).json({ error: "CONFLICT", message: "Duplicate resource" });
  }
  logger.error({ error }, "Unhandled API error");
  return res.status(500).json({ error: "INTERNAL_SERVER_ERROR", message: "Something went wrong" });
};
