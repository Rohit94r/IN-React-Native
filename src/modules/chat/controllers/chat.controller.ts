import { asyncHandler } from "../../../lib/asyncHandler";
import { ChatService } from "../services/chat.service";

const service = new ChatService();

export const chatController = {
  send: asyncHandler(async (req, res) => res.status(201).json(await service.send(req.user!.id, req.body.receiverId, req.body.body))),
  messages: asyncHandler(async (req, res) => res.json(await service.messages(req.user!.id, req.params.userId, req.query))),
  conversations: asyncHandler(async (req, res) => res.json(await service.conversations(req.user!.id)))
};
