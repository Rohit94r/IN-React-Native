import request from "supertest";
import { createApp } from "../src/app";

describe("app", () => {
  it("serves health check", async () => {
    const res = await request(createApp()).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
