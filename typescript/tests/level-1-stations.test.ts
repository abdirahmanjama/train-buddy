import request from "supertest";
import { describe, expect, test } from "vitest";

import { app } from "../src/app.ts";

const get = (path: string) => request(app).get(path);
const names = (stations: { name: string }[]) => stations.map((station) => station.name);

describe("Level 1: GET /stations", () => {
  test("lists every station", async () => {
    const response = await get("/stations");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(14);
  });

  test("stations are sorted by name", async () => {
    const result = names((await get("/stations")).body);

    expect(result).toEqual([...result].sort());
    expect(result[0]).toBe("Birmingham New Street");
  });

  test("stations use camelCase fields", async () => {
    const station = (await get("/stations")).body[0];

    expect(Object.keys(station).sort()).toEqual(
      ["code", "countryCode", "id", "latitude", "longitude", "name"],
    );
  });

  test("search filters by name", async () => {
    const result = names((await get("/stations?search=london")).body);

    expect(result).toEqual(["London Euston", "London King's Cross", "London Paddington"]);
  });

  test("search ignores case", async () => {
    const lower = await get("/stations?search=london");
    const upper = await get("/stations?search=LONDON");

    expect(upper.status).toBe(200);
    expect(upper.body).toHaveLength(3);
    expect(lower.body).toEqual(upper.body);
  });

  test("search with no matches returns an empty list", async () => {
    const response = await get("/stations?search=hogwarts");

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});
