import { Request, Response } from "express";
import { asyncHandler } from "../../../lib/asyncHandler";
import { MediaService } from "../services/media.service";

const service = new MediaService();

export const mediaController = {
  uploadPhoto: asyncHandler(async (req: Request, res: Response) => res.status(201).json(await service.uploadPhoto(req.user!.id, req.file))),
  uploadKyc: asyncHandler(async (req: Request, res: Response) => res.status(201).json(await service.uploadKyc(req.user!.id, req.file)))
};
