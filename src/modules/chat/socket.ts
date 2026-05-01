import { Server } from "http";
import { Server as SocketServer } from "socket.io";
import { env } from "../../config/env";
import { verifyAccessToken } from "../../lib/jwt";
import { prisma } from "../../lib/prisma";
import { ChatService } from "./services/chat.service";

const chat = new ChatService();

export function createSocketServer(server: Server) {
  const io = new SocketServer(server, {
    cors: { origin: env.APP_ORIGIN, credentials: true }
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) return next(new Error("Unauthorized"));
    try {
      const payload = verifyAccessToken(token);
      socket.data.userId = payload.sub;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", async (socket) => {
    const userId = socket.data.userId as string;
    socket.join(`user:${userId}`);
    io.emit("presence:online", { userId });
    await prisma.user.update({ where: { id: userId }, data: { lastSeenAt: new Date() } }).catch(() => undefined);

    socket.on("chat:join", ({ matchId }) => socket.join(`match:${matchId}`));
    socket.on("chat:typing", ({ receiverId, isTyping }) => io.to(`user:${receiverId}`).emit("chat:typing", { userId, isTyping }));
    socket.on("chat:read", async ({ matchId }) => {
      await prisma.message.updateMany({ where: { matchId, receiverId: userId, readAt: null }, data: { readAt: new Date() } });
      io.to(`match:${matchId}`).emit("chat:read", { matchId, userId });
    });
    socket.on("chat:message", async ({ receiverId, body }, ack) => {
      try {
        const message = await chat.send(userId, receiverId, body);
        io.to(`user:${receiverId}`).emit("chat:message", message);
        socket.emit("chat:message", message);
        ack?.({ ok: true, message });
      } catch (error: any) {
        ack?.({ ok: false, error: error.message });
      }
    });
    socket.on("disconnect", async () => {
      await prisma.user.update({ where: { id: userId }, data: { lastSeenAt: new Date() } }).catch(() => undefined);
      io.emit("presence:offline", { userId, lastSeenAt: new Date() });
    });
  });

  return io;
}
