from fastapi import FastAPI

from app.data import load_journeys, load_stations

app = FastAPI(title="Train Buddy")

stations = load_stations()
journeys = load_journeys()


@app.get("/health")
def health():
    return {"status": "ok"}


# Your endpoints go here. Start with Level 1 in the README.
