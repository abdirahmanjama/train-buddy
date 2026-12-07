# Train Buddy: Python

The exercise itself is in the [main README](../README.md). This page is just about running the Python version.

## Setup

You'll need Python 3.12 or newer. From this `python/` folder:

```bash
python -m venv .venv
source .venv/bin/activate        # on Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

## Run the API

```bash
fastapi dev app/main.py
```

Then open http://localhost:8000/health. You should see `{"status":"ok"}`.

FastAPI also gives you interactive docs at http://localhost:8000/docs, which is a handy way to try your endpoints as you build them.

## Run the tests

```bash
pytest                                     # everything
pytest tests/test_level_1_stations.py      # one level
pytest tests/test_level_1_stations.py -v   # one level, with each test's name
```

Only the health test passes at the start. That's expected.

## What's already here

| File | What it does |
| --- | --- |
| `app/main.py` | The FastAPI app. Your endpoints go here. |
| `app/models.py` | Pydantic models for `Station` and `Journey`. |
| `app/data.py` | Loads the JSON files from `../data` into those models. |
| `tests/` | One test file per level. |

`stations` and `journeys` are loaded once when the app starts, as lists at the top of `main.py`.

The models use snake_case in Python (`journey.origin_id`, `journey.depart_at`) and come out as camelCase in the JSON (`originId`, `departAt`). If you add a field called `duration_minutes` to a model, it will show up as `durationMinutes` in the response.

## Returning errors

The README asks for errors to look like `{"error": "Station not found"}`. FastAPI's own `HTTPException` puts the message under `detail` instead, so return a `JSONResponse` yourself:

```python
from fastapi.responses import JSONResponse

return JSONResponse(status_code=404, content={"error": "Station not found"})
```

Once you have a few of these, think about whether there's a neater way. Look up FastAPI's [exception handlers](https://fastapi.tiangolo.com/tutorial/handling-errors/#install-custom-exception-handlers).

## Docs worth reading

- [FastAPI: query parameters](https://fastapi.tiangolo.com/tutorial/query-params/)
- [FastAPI: path parameters](https://fastapi.tiangolo.com/tutorial/path-params/)
- [Python: `sorted` and sort keys](https://docs.python.org/3/howto/sorting.html)
- [Python: `datetime.fromisoformat`](https://docs.python.org/3/library/datetime.html#datetime.datetime.fromisoformat)
