import { Router } from "express";
import { requireAuth } from "../../../middleware/auth";
import { validate } from "../../../middleware/validate";
import { chatController } from "../controllers/chat.controller";
import { sendMessageSchema, userParamSchema } from "../validators/chat.validator";

export const chatRoutes = Router();
chatRoutes.use(requireAuth);
chatRoutes.post("/send", validate(sendMessageSchema), chatController.send);
chatRoutes.get("/messages/:userId", validate(userParamSchema), chatController.messages);
chatRoutes.get("/conversations", chatController.conversations);
