import request from "supertest";
import { describe, expect, test } from "vitest";

import { app } from "../src/app.ts";

const search = (query: string) =>
  request(app).get(`/journeys?origin=EUS&destination=MAN&${query}`);

describe("Level 4: search options", () => {
  test("journeys include duration in minutes", async () => {
    const journeys = (await search("date=2027-01-11")).body;

    expect(journeys.map((journey: { durationMinutes: number }) => journey.durationMinutes))
      .toEqual([159, 136, 155, 126]);
  });

  test("maxChanges=0 returns direct trains only", async () => {
    const journeys = (await search("maxChanges=0")).body;

    expect(journeys).toHaveLength(6);
    for (const journey of journeys) {
      expect(journey.changes).toBe(0);
    }
  });

  test("sort by price", async () => {
    const journeys = (await search("sort=price")).body;
    const prices = journeys.map((journey: { price: { amount: number } }) => journey.price.amount);

    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(prices[0]).toBe(5699);
  });

  test("sort by price breaks ties with departure", async () => {
    const journeys = (await search("date=2027-01-11&sort=price")).body;

    expect(journeys.slice(0, 2).map((journey: { departAt: string }) => journey.departAt)).toEqual([
      "2027-01-11T08:45:00Z",
      "2027-01-11T09:30:00Z",
    ]);
  });

  test("sort by duration", async () => {
    const journeys = (await search("sort=duration")).body;
    const durations = journeys.map((journey: { durationMinutes: number }) => journey.durationMinutes);

    expect(durations).toEqual([...durations].sort((a, b) => a - b));
    expect(durations[0]).toBe(126);
  });

  test("default sort is departure", async () => {
    const byDefault = await search("");
    const byDeparture = await search("sort=departure");

    expect(byDeparture.status).toBe(200);
    expect(byDeparture.body[0]).toHaveProperty("durationMinutes");
    expect(byDefault.body).toEqual(byDeparture.body);
  });

  test("unknown sort returns 400", async () => {
    const response = await search("sort=cheapest");

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("error");
  });

  test("negative maxChanges returns 400", async () => {
    expect((await search("maxChanges=-1")).status).toBe(400);
  });

  test("non-numeric maxChanges returns 400", async () => {
    expect((await search("maxChanges=lots")).status).toBe(400);
  });
});
