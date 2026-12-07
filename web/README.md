# Train Buddy: web

The exercise itself is in the [main README](../README.md). This page is just about running the front end.

## Setup

You'll need Node 22 or newer. From this `web/` folder:

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

Start your API first, from `python/` or `typescript/`. If the page says "Can't reach the API", check that it's running on port 8000.

## How it talks to the API

The browser calls `/api/...` and Vite forwards it to your API on port 8000, with the `/api` part removed:

| In the browser | Reaches your API as |
| --- | --- |
| `/api/stations` | `http://localhost:8000/stations` |
| `/api/journeys?origin=EUS&destination=MAN` | `http://localhost:8000/journeys?origin=EUS&destination=MAN` |

This is set up in `vite.config.ts`. It means the front end and the API look like the same website to the browser, so you don't need to set up CORS.

## What's already here

| File | What it does |
| --- | --- |
| `src/App.tsx` | The page. Your components go here. |
| `src/ApiStatus.tsx` | Checks `/health` and shows whether the API is up. A small example of fetching data in a component. |
| `src/api.ts` | `getJson`, which calls the API and throws an `ApiError` with the API's error message when something goes wrong. Add your own functions here. |
| `src/types.ts` | `Station` and `Journey` types. |
| `src/styles.css` | Ready-made classes: `form`, `field`, `list`, `card`, `card-cancelled`, `card-highlight`, `badge`, `badge-red`, `badge-green`, `price`, `muted`, `message`, `message-error`. |

## Other commands

```bash
npm run typecheck   # check your types
npm run build       # production build into dist/
```

## Docs worth reading

- [React: Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects) (fetching data in `useEffect`)
- [React: Reacting to input with state](https://react.dev/learn/reacting-to-input-with-state) (loading, error and empty states)
- [MDN: `URLSearchParams`](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)
- [MDN: `Intl.DateTimeFormat`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
