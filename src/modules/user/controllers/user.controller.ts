import { Request, Response } from "express";
import { asyncHandler } from "../../../lib/asyncHandler";
import { UserService } from "../services/user.service";

const service = new UserService();

export const userController = {
  me: asyncHandler(async (req: Request, res: Response) => res.json(await service.me(req.user!.id))),
  updateMe: asyncHandler(async (req: Request, res: Response) => res.json(await service.updateMe(req.user!.id, req.body))),
  location: asyncHandler(async (req: Request, res: Response) => res.json(await service.updateLocation(req.user!.id, req.body))),
  interests: asyncHandler(async (req: Request, res: Response) =>
    res.json(await service.updateInterests(req.user!.id, req.body.interests))
  )
};
