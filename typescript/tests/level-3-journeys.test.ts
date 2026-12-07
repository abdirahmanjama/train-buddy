import request from "supertest";
import { describe, expect, test } from "vitest";

import { app } from "../src/app.ts";

const get = (path: string) => request(app).get(path);

describe("Level 3: GET /journeys", () => {
  test("returns journeys between two stations", async () => {
    const response = await get("/journeys?origin=EUS&destination=MAN");

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(12);
  });

  test("only returns journeys in that direction", async () => {
    const euston = (await get("/stations/EUS")).body;
    const manchester = (await get("/stations/MAN")).body;
    const journeys = (await get("/journeys?origin=EUS&destination=MAN")).body;

    for (const journey of journeys) {
      expect(journey.originId).toBe(euston.id);
      expect(journey.destinationId).toBe(manchester.id);
    }
  });

  test("journeys are sorted by departure", async () => {
    const journeys = (await get("/journeys?origin=EUS&destination=MAN")).body;
    const departures = journeys.map((journey: { departAt: string }) => journey.departAt);

    expect(departures).toEqual([...departures].sort());
  });

  test("filters by date", async () => {
    const journeys = (await get("/journeys?origin=EUS&destination=MAN&date=2027-01-11")).body;

    expect(journeys.map((journey: { departAt: string }) => journey.departAt)).toEqual([
      "2027-01-11T08:45:00Z",
      "2027-01-11T09:30:00Z",
      "2027-01-11T14:00:00Z",
      "2027-01-11T17:45:00Z",
    ]);
  });

  test("station codes are not case sensitive", async () => {
    const upper = await get("/journeys?origin=EUS&destination=MAN");
    const lower = await get("/journeys?origin=eus&destination=man");

    expect(lower.status).toBe(200);
    expect(lower.body).toHaveLength(12);
    expect(lower.body).toEqual(upper.body);
  });

  test("cancelled journeys are included", async () => {
    const journeys = (await get("/journeys?origin=EUS&destination=MAN&date=2027-01-12")).body;
    const cancelled = journeys.filter((journey: { isCancelled: boolean }) => journey.isCancelled);

    expect(cancelled).toHaveLength(1);
    expect(cancelled[0].disruptionMessage).toBeTruthy();
  });

  test("missing origin returns 400", async () => {
    const response = await get("/journeys?destination=MAN");

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("error");
  });

  test("missing destination returns 400", async () => {
    const response = await get("/journeys?origin=EUS");

    expect(response.status).toBe(400);
  });

  test("unknown station returns 404", async () => {
    const response = await get("/journeys?origin=EUS&destination=XYZ");

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty("error");
  });

  test("no journeys between real stations returns an empty list", async () => {
    const response = await get("/journeys?origin=BTN&destination=CBG");

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });
});
