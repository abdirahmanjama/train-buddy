import express from "express";

import { loadJourneys, loadStations } from "./data.ts";

export const app = express();

const stations = loadStations();
const journeys = loadJourneys();

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Your endpoints go here. Start with Level 1 in the README.
