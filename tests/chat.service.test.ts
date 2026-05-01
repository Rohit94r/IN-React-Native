import { ChatService } from "../src/modules/chat/services/chat.service";

describe("ChatService", () => {
  const repo: any = {
    activeMatch: jest.fn(),
    isBlocked: jest.fn(),
    createMessage: jest.fn()
  };
  const notifications: any = { send: jest.fn() };

  beforeEach(() => jest.clearAllMocks());

  it("blocks chat without match", async () => {
    repo.activeMatch.mockResolvedValueOnce(null);
    await expect(new ChatService(repo, notifications).send("a", "b", "hi")).rejects.toMatchObject({ code: "MATCH_REQUIRED" });
  });

  it("blocks chat when users are blocked", async () => {
    repo.activeMatch.mockResolvedValueOnce({ id: "match", status: "ACTIVE" });
    repo.isBlocked.mockResolvedValueOnce(true);
    await expect(new ChatService(repo, notifications).send("a", "b", "hi")).rejects.toMatchObject({ code: "BLOCKED_CHAT" });
  });

  it("sends message to matched user", async () => {
    repo.activeMatch.mockResolvedValueOnce({ id: "match", status: "ACTIVE" });
    repo.isBlocked.mockResolvedValueOnce(false);
    repo.createMessage.mockResolvedValueOnce({ id: "message" });
    await expect(new ChatService(repo, notifications).send("a", "b", "hi")).resolves.toEqual({ id: "message" });
  });
});
