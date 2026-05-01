import { NextFunction, Request, Response } from "express";
import { Role } from "@prisma/client";
import { AppError } from "../lib/errors";
import { verifyAccessToken } from "../lib/jwt";

export function requireAuth(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return next(new AppError(401, "Missing bearer token", "UNAUTHENTICATED"));
  try {
    const payload = verifyAccessToken(header.slice(7));
    req.user = { id: payload.sub, role: payload.role as Role };
    next();
  } catch {
    next(new AppError(401, "Invalid or expired token", "UNAUTHENTICATED"));
  }
}

export function requireRole(...roles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) return next(new AppError(401, "Authentication required", "UNAUTHENTICATED"));
    if (!roles.includes(req.user.role)) return next(new AppError(403, "Forbidden", "FORBIDDEN"));
    next();
  };
}
