import { SwipeService } from "../src/modules/swipe/services/swipe.service";

describe("SwipeService", () => {
  const target = { id: "target" };
  const repo: any = {
    findUser: jest.fn().mockResolvedValue(target),
    existing: jest.fn(),
    reciprocalLike: jest.fn(),
    create: jest.fn().mockResolvedValue({ id: "swipe" })
  };
  const matches: any = { create: jest.fn() };
  const notifications: any = { send: jest.fn() };

  beforeEach(() => jest.clearAllMocks());

  it("prevents self swipe", async () => {
    await expect(new SwipeService(repo, matches, notifications).swipe("a", "a", "LIKE")).rejects.toMatchObject({ code: "SELF_SWIPE" });
  });

  it("prevents duplicate swipe", async () => {
    repo.existing.mockResolvedValueOnce({ id: "existing" });
    await expect(new SwipeService(repo, matches, notifications).swipe("a", "b", "LIKE")).rejects.toMatchObject({ code: "DUPLICATE_SWIPE" });
  });

  it("creates match on reciprocal likes", async () => {
    repo.existing.mockResolvedValueOnce(null);
    repo.reciprocalLike.mockResolvedValueOnce({ action: "LIKE" });
    matches.create.mockResolvedValueOnce({ id: "match" });
    const result = await new SwipeService(repo, matches, notifications).swipe("a", "b", "LIKE");
    expect(result.match).toEqual({ id: "match" });
  });
});
