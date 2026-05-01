import { Request, Response } from "express";
import { asyncHandler } from "../../../lib/asyncHandler";
import { AuthService } from "../services/auth.service";

const service = new AuthService();

export const authController = {
  google: asyncHandler(async (req: Request, res: Response) => {
    res.json(await service.firebaseLogin(req.body.idToken, req.body.fcmToken, req.body.platform));
  }),
  phone: asyncHandler(async (req: Request, res: Response) => {
    res.json(await service.firebaseLogin(req.body.idToken, req.body.fcmToken, req.body.platform));
  }),
  refresh: asyncHandler(async (req: Request, res: Response) => {
    res.json(await service.refresh(req.body.refreshToken));
  })
};
