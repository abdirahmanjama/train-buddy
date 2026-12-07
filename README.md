# Train Buddy

Train Buddy is a pretend train-ticket app. You're building its backend: an API that lets someone look up stations and search for journeys between them.

There's no database. All the data lives in two JSON files in [`data/`](data), and your job is to turn it into a set of API endpoints. The same exercise comes in two languages, so pick one:

| Folder | Stack |
| --- | --- |
| [`python/`](python) | Python 3.12+, FastAPI, pytest |
| [`typescript/`](typescript) | Node 22+, Express, Vitest |

Both versions read the same data, have the same endpoints to build and come with the same tests, so you can do it in one language and then try the other.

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

## How it works

The work is split into levels. Each level has its own test file, and the tests fail until you build that level. Run one level at a time, get it green, then move on.

Only `GET /health` exists when you start. Loading the data and the models/types for stations and journeys are already done for you, so you can focus on the endpoints.

Setup instructions are in the README inside each language folder.

When something goes wrong, return the right status code and a JSON body with an `error` message, for example:

```json
{ "error": "Station not found" }
```

## Level 1: List stations

`GET /stations`

- Returns every station, sorted A to Z by name.
- Takes an optional `search` query parameter. `GET /stations?search=london` returns only the stations whose name contains "london". It shouldn't matter whether the user types `london`, `London` or `LONDON`.

## Level 2: Get one station

`GET /stations/{code}`

- Looks up a station by its code, for example `GET /stations/EUS`.
- The code should work in lowercase too (`/stations/eus`).
- If no station has that code, return `404`.

## Level 3: Search for journeys

`GET /journeys?origin=EUS&destination=MAN`

People search with station codes, but journeys store station IDs. You'll need to get from one to the other.

- Returns the journeys from `origin` to `destination`, earliest departure first.
- Takes an optional `date` (like `2027-01-11`) and returns only journeys that depart on that day.
- Cancelled journeys are still returned. The person searching wants to know about them.
- If `origin` or `destination` is missing, return `400`.
- If either code isn't a real station, return `404`.
- If both stations exist but there are no journeys between them, that isn't an error. Return `200` with an empty list.

## Level 4: Make the results more useful

Requirements have changed. The people building the Train Buddy app want more from the search.

- Every journey returned by `GET /journeys` should include a `durationMinutes` field: how long the journey takes, in minutes.
- Add an optional `maxChanges` parameter. `maxChanges=0` means direct trains only.
- Add an optional `sort` parameter that takes `departure` (the default), `price` or `duration`. When two journeys tie, the earlier departure comes first.
- If `sort` is anything else, or `maxChanges` isn't a whole number of 0 or more, return `400`.

## Level 5: Cheapest fare

`GET /journeys/cheapest?origin=EUS&destination=MAN&date=2027-01-11`

- Returns the single cheapest journey (not a list), including `durationMinutes`.
- Cancelled journeys don't count. You can't buy a ticket for a train that isn't running.
- If two journeys cost the same, return the one that departs first.
- Same `400` and `404` rules as Level 3. If nothing can be booked, return `404`.

## Stretch challenges

These don't have tests. Write your own.

1. **Pagination.** Add `limit` and `offset` to `GET /journeys`. What should happen when `offset` is past the end?
2. **Nearby stations.** `GET /stations/nearby?lat=51.5&lon=-0.12&radiusKm=10`. Look up the haversine formula.
3. **Bookings.** `POST /bookings` takes a `journeyId` and a passenger name, and keeps bookings in memory. You shouldn't be able to book a cancelled journey. Add `GET /bookings/{id}`.
4. **A front end.** A search form and a results list that call your API.

## Talk about it

This is the kind of exercise you might get in a pairing interview, where you're asked to explain your choices as you go. Once you're done, try answering these out loud:

- Where did you put the logic: in the route handler, or somewhere else? Why?
- How did you turn station codes into IDs? What would that cost if there were a million journeys?
- Why are prices stored in pence?
- If the data moved into a real database tomorrow, which parts of your code would change?
- What did you test, and what didn't you test?
