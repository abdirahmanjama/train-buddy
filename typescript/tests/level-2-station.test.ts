import request from "supertest";
import { describe, expect, test } from "vitest";

import { app } from "../src/app.ts";

const get = (path: string) => request(app).get(path);

describe("Level 2: GET /stations/:code", () => {
  test("gets a station by code", async () => {
    const response = await get("/stations/EUS");

    expect(response.status).toBe(200);
    expect(response.body.name).toBe("London Euston");
  });

  test("code is not case sensitive", async () => {
    const response = await get("/stations/eus");

    expect(response.status).toBe(200);
    expect(response.body.code).toBe("EUS");
  });

  test("unknown code returns 404", async () => {
    const response = await get("/stations/XYZ");

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty("error");
  });
});
