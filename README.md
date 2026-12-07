# Train Buddy

Train Buddy is a pretend train-ticket app. You're building it end to end: an API that lets someone look up stations and search for journeys, and a web page that shows the results.

There's no database. All the data lives in two JSON files in [`data/`](data). Your job is to turn it into API endpoints, then show it in the browser.

| Folder | What it is |
| --- | --- |
| [`python/`](python) | The API in Python 3.12+, FastAPI, pytest |
| [`typescript/`](typescript) | The API in TypeScript, Node 22+, Express, Vitest |
| [`web/`](web) | The front end in React and TypeScript, built with Vite |

Pick one language for the API. Both versions read the same data, have the same endpoints to build and come with the same tests, so you can do it in one and then try the other. Both run on port 8000, and the front end talks to whichever one is running.

## Running everything

You need two terminals:

1. Start your API (see the README in [`python/`](python) or [`typescript/`](typescript)). It runs on http://localhost:8000.
2. Start the front end (see [`web/`](web)). It runs on http://localhost:5173.

Open http://localhost:5173. If you see "API connected", the two are talking to each other.

Do the API levels first. Each UI level needs the API levels before it.

## The data

**Stations** (`data/stations.json`)

```json
{
  "id": "2c1f0e3a-...",
  "name": "London Euston",
  "code": "EUS",
  "countryCode": "GB",
  "latitude": 51.5281,
  "longitude": -0.1337
}
```

**Journeys** (`data/journeys.json`)

```json
{
  "id": "9b3e2f1c-...",
  "originId": "2c1f0e3a-...",
  "destinationId": "7a8d4b2e-...",
  "departAt": "2027-01-11T09:30:00Z",
  "arriveAt": "2027-01-11T11:43:00Z",
  "price": { "amount": 6419, "currency": "GBP" },
  "changes": 0,
  "carrier": "Northbound Rail",
  "isCancelled": false,
  "disruptionMessage": null
}
```

A few things worth knowing before you start:

- A journey points at its stations by `originId` and `destinationId`, not by name or code.
- `price.amount` is in **pence**, so `6419` means £64.19. Money is stored as whole numbers to avoid rounding errors with decimals.
- Times are in UTC (that's what the `Z` on the end means).
- Journeys run on 11, 12 and 13 January 2027.
- Some journeys are cancelled. They have `isCancelled: true` and a `disruptionMessage` saying why.

## API levels

The work is split into levels. Each level has its own test file, and the tests fail until you build that level. Run one level at a time, get it green, then move on.

Only `GET /health` exists when you start. Loading the data and the models/types for stations and journeys are already done for you, so you can focus on the endpoints.

Setup instructions are in the README inside each language folder.

When something goes wrong, return the right status code and a JSON body with an `error` message, for example:

```json
{ "error": "Station not found" }
```

### Level 1: List stations

`GET /stations`

- Returns every station, sorted A to Z by name.
- Takes an optional `search` query parameter. `GET /stations?search=london` returns only the stations whose name contains "london". It shouldn't matter whether the user types `london`, `London` or `LONDON`.

### Level 2: Get one station

`GET /stations/{code}`

- Looks up a station by its code, for example `GET /stations/EUS`.
- The code should work in lowercase too (`/stations/eus`).
- If no station has that code, return `404`.

### Level 3: Search for journeys

`GET /journeys?origin=EUS&destination=MAN`

People search with station codes, but journeys store station IDs. You'll need to get from one to the other.

- Returns the journeys from `origin` to `destination`, earliest departure first.
- Takes an optional `date` (like `2027-01-11`) and returns only journeys that depart on that day.
- Cancelled journeys are still returned. The person searching wants to know about them.
- If `origin` or `destination` is missing, return `400`.
- If either code isn't a real station, return `404`.
- If both stations exist but there are no journeys between them, that isn't an error. Return `200` with an empty list.

### Level 4: Make the results more useful

Requirements have changed. The people building the Train Buddy app want more from the search.

- Every journey returned by `GET /journeys` should include a `durationMinutes` field: how long the journey takes, in minutes.
- Add an optional `maxChanges` parameter. `maxChanges=0` means direct trains only.
- Add an optional `sort` parameter that takes `departure` (the default), `price` or `duration`. When two journeys tie, the earlier departure comes first.
- If `sort` is anything else, or `maxChanges` isn't a whole number of 0 or more, return `400`.

### Level 5: Cheapest fare

`GET /journeys/cheapest?origin=EUS&destination=MAN&date=2027-01-11`

- Returns the single cheapest journey (not a list), including `durationMinutes`.
- Cancelled journeys don't count. You can't buy a ticket for a train that isn't running.
- If two journeys cost the same, return the one that departs first.
- Same `400` and `404` rules as Level 3. If nothing can be booked, return `404`.

## UI levels

The front end starts as an almost empty page with a check that the API is up. `web/src/api.ts` has a `getJson` helper for calling the API, `web/src/types.ts` has the types, and `web/src/styles.css` has ready-made classes (`card`, `badge`, `form`, `message` and more) so you can spend your time on the React rather than the CSS.

There are no tests for the UI levels. Check your work in the browser.

### UI Level 1: Show the stations

Needs API Level 1.

- Show every station in a list, with its name and code.
- Add a search box. As the user types, the list should update using `GET /stations?search=`.
- If nothing matches, say so instead of showing an empty list.

### UI Level 2: Search for a journey

Needs API Levels 3 and 4.

- Build a form with two dropdowns ("From" and "To") filled with the stations, and a date picker for 11 to 13 January 2027.
- The Search button stays disabled until both stations are picked.
- Show the results as a list. Each journey shows:
  - departure and arrival times, like `09:30 → 11:43`
  - the duration, like `2h 13m`
  - "Direct", "1 change" or "2 changes"
  - the carrier
  - the price in pounds, like `£64.19` (remember the API sends pence)

### UI Level 3: Loading, errors and cancellations

- Show "Searching..." while the request is running, and don't let the user search twice at once.
- If the API returns an error, show its `error` message.
- If there are no trains, say "No trains found" rather than showing nothing.
- Show cancelled journeys faded out, with a "Cancelled" badge and the disruption message, and no price.

### UI Level 4: Sorting and filtering

Needs API Level 4.

- Add a "Sort by" dropdown (Departure, Price, Duration) and a "Direct only" checkbox.
- Send them to the API as `sort` and `maxChanges=0`. Don't sort or filter in the browser. The API already does it.

### UI Level 5: Highlight the cheapest

Needs API Level 5.

- When you search, also call `GET /journeys/cheapest` and highlight that journey in the results with a "Cheapest" badge.
- If the cheapest endpoint returns `404`, there's nothing to highlight. That's not an error, so don't show an error message.

## Stretch challenges

These don't have tests. Write your own.

1. **Pagination.** Add `limit` and `offset` to `GET /journeys`. What should happen when `offset` is past the end?
2. **Nearby stations.** `GET /stations/nearby?lat=51.5&lon=-0.12&radiusKm=10`. Look up the haversine formula.
3. **Bookings.** `POST /bookings` takes a `journeyId` and a passenger name, and keeps bookings in memory. You shouldn't be able to book a cancelled journey. Add `GET /bookings/{id}`.
4. **Remember the search.** Put the search in the URL (`?origin=EUS&destination=MAN`) so a user can refresh or share the page and get the same results.
5. **UI tests.** Use [Vitest](https://vitest.dev/) and [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) to test your journey card, with the API mocked.

## Talk about it

This is the kind of exercise you might get in a pairing interview, where you're asked to explain your choices as you go. Once you're done, try answering these out loud:

- Where did you put the logic: in the route handler, or somewhere else? Why?
- How did you turn station codes into IDs? What would that cost if there were a million journeys?
- Why are prices stored in pence?
- If the data moved into a real database tomorrow, which parts of your code would change?
- What did you test, and what didn't you test?
- Why does the front end ask the API to sort and filter instead of doing it in the browser? When might you do it in the browser instead?
