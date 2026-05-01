import { Request, Response } from "express";
import { requireAuth } from "../src/middleware/auth";
import { signAccessToken } from "../src/lib/jwt";

describe("auth middleware", () => {
  it("rejects missing token", () => {
    const next = jest.fn();
    requireAuth({ headers: {} } as Request, {} as Response, next);
    expect(next.mock.calls[0][0].statusCode).toBe(401);
  });

  it("attaches user for valid token", () => {
    const token = signAccessToken({ sub: "user-id", role: "USER" });
    const req = { headers: { authorization: `Bearer ${token}` } } as Request;
    const next = jest.fn();
    requireAuth(req, {} as Response, next);
    expect(req.user).toEqual({ id: "user-id", role: "USER" });
    expect(next).toHaveBeenCalledWith();
  });
});
