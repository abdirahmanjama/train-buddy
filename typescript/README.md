# Train Buddy: TypeScript

The exercise itself is in the [main README](../README.md). This page is just about running the TypeScript version.

## Setup

You'll need Node 22 or newer. From this `typescript/` folder:

```bash
npm install
```

## Run the API

```bash
npm run dev
```

Then open http://localhost:8000/health. You should see `{"status":"ok"}`. The server restarts by itself when you save a file.

## Run the tests

```bash
npm test                         # everything, once
npm test -- level-1              # one level
npm run test:watch -- level-1    # one level, re-running every time you save
npm run typecheck                # check your types
```

Only the health test passes at the start. That's expected.

## What's already here

| File | What it does |
| --- | --- |
| `src/app.ts` | The Express app. Your endpoints go here. |
| `src/server.ts` | Starts the app on a port. You shouldn't need to touch it. |
| `src/types.ts` | `Station` and `Journey` types. |
| `src/data.ts` | Loads the JSON files from `../data`. |
| `tests/` | One test file per level. |

`app` lives in its own file, separate from `server.ts`, so the tests can call it directly with [supertest](https://github.com/ladjs/supertest) without starting a real server.

## Returning errors

The README asks for errors to look like `{"error": "Station not found"}`:

```ts
res.status(404).json({ error: "Station not found" });
```

Once you have a few of these, think about whether there's a neater way. Look up Express [error handling](https://expressjs.com/en/guide/error-handling.html).

## Things that might catch you out

- Query parameters come in as strings (or `undefined`), even when they look like numbers. `req.query.maxChanges` is `"0"`, not `0`.
- `Array.prototype.sort` changes the array you call it on. If you sort `stations` directly, you've changed it for every request after that one.
- Order matters when you register routes. Think about what happens to `/journeys/cheapest` if a route like `/journeys/:id` is registered first.

## Docs worth reading

- [Express: routing](https://expressjs.com/en/guide/routing.html)
- [MDN: `Array.prototype.sort`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort)
- [MDN: `Date`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
