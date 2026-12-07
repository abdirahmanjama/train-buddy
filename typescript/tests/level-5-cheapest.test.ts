import request from "supertest";
import { describe, expect, test } from "vitest";

import { app } from "../src/app.ts";

const get = (path: string) => request(app).get(path);

describe("Level 5: GET /journeys/cheapest", () => {
  test("returns the cheapest journey", async () => {
    const response = await get("/journeys/cheapest?origin=EUS&destination=MAN");

    expect(response.status).toBe(200);
    expect(response.body.price.amount).toBe(5699);
    expect(response.body.departAt).toBe("2027-01-13T15:15:00Z");
  });

  test("returns a single journey with its duration", async () => {
    const journey = (await get("/journeys/cheapest?origin=EUS&destination=MAN")).body;

    expect(Array.isArray(journey)).toBe(false);
    expect(journey.durationMinutes).toBe(127);
  });

  test("skips cancelled journeys", async () => {
    // The cheapest train from Manchester to Leeds on 12 January is cancelled.
    const journey = (await get("/journeys/cheapest?origin=MAN&destination=LDS&date=2027-01-12")).body;

    expect(journey.isCancelled).toBe(false);
    expect(journey.price.amount).toBe(2349);
  });

  test("ties go to the earlier departure", async () => {
    const journey = (await get("/journeys/cheapest?origin=MAN&destination=LDS&date=2027-01-12")).body;

    expect(journey.departAt).toBe("2027-01-12T10:00:00Z");
  });

  test("returns 404 when everything is cancelled", async () => {
    const response = await get("/journeys/cheapest?origin=LDS&destination=MAN&date=2027-01-13");

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty("error");
  });

  test("returns 404 when there are no journeys", async () => {
    const response = await get("/journeys/cheapest?origin=BTN&destination=CBG");

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty("error");
  });

  test("missing destination returns 400", async () => {
    expect((await get("/journeys/cheapest?origin=EUS")).status).toBe(400);
  });

  test("unknown station returns 404", async () => {
    const response = await get("/journeys/cheapest?origin=XYZ&destination=MAN");

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty("error");
  });
});
