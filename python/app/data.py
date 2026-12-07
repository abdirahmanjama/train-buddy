import json
from pathlib import Path

from app.models import Journey, Station

DATA_DIR = Path(__file__).resolve().parents[2] / "data"


def load_stations() -> list[Station]:
    with open(DATA_DIR / "stations.json", encoding="utf-8") as f:
        return [Station.model_validate(item) for item in json.load(f)]


def load_journeys() -> list[Journey]:
    with open(DATA_DIR / "journeys.json", encoding="utf-8") as f:
        return [Journey.model_validate(item) for item in json.load(f)]
