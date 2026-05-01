import request from "supertest";
import { createApp } from "../src/app";

describe("app", () => {
  it("serves a styled API landing page", async () => {
    const res = await request(createApp()).get("/");
    expect(res.status).toBe(200);
    expect(res.type).toContain("html");
    expect(res.text).toContain("Social API Studio");
    expect(res.text).toContain("Open API docs");
  });

  it("serves health check", async () => {
    const res = await request(createApp()).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });
});
