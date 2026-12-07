import { readFileSync } from "node:fs";

import type { Journey, Station } from "./types.ts";

const dataDir = new URL("../../data/", import.meta.url);

function readJson<T>(fileName: string): T {
  return JSON.parse(readFileSync(new URL(fileName, dataDir), "utf-8"));
}

export function loadStations(): Station[] {
  return readJson<Station[]>("stations.json");
}

export function loadJourneys(): Journey[] {
  return readJson<Journey[]>("journeys.json");
}
