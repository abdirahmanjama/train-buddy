def test_returns_journeys_between_two_stations(client):
    response = client.get("/journeys?origin=EUS&destination=MAN")

    assert response.status_code == 200
    assert len(response.json()) == 12


def test_only_returns_journeys_in_that_direction(client):
    euston = client.get("/stations/EUS").json()
    manchester = client.get("/stations/MAN").json()

    for journey in client.get("/journeys?origin=EUS&destination=MAN").json():
        assert journey["originId"] == euston["id"]
        assert journey["destinationId"] == manchester["id"]


def test_journeys_are_sorted_by_departure(client):
    journeys = client.get("/journeys?origin=EUS&destination=MAN").json()
    departures = [journey["departAt"] for journey in journeys]

    assert departures == sorted(departures)


def test_filters_by_date(client):
    journeys = client.get("/journeys?origin=EUS&destination=MAN&date=2027-01-11").json()

    assert [journey["departAt"] for journey in journeys] == [
        "2027-01-11T08:45:00Z",
        "2027-01-11T09:30:00Z",
        "2027-01-11T14:00:00Z",
        "2027-01-11T17:45:00Z",
    ]


def test_station_codes_are_not_case_sensitive(client):
    upper = client.get("/journeys?origin=EUS&destination=MAN")
    lower = client.get("/journeys?origin=eus&destination=man")

    assert lower.status_code == 200
    assert len(lower.json()) == 12
    assert lower.json() == upper.json()


def test_cancelled_journeys_are_included(client):
    journeys = client.get("/journeys?origin=EUS&destination=MAN&date=2027-01-12").json()
    cancelled = [journey for journey in journeys if journey["isCancelled"]]

    assert len(cancelled) == 1
    assert cancelled[0]["disruptionMessage"]


def test_missing_origin_returns_400(client):
    response = client.get("/journeys?destination=MAN")

    assert response.status_code == 400
    assert "error" in response.json()


def test_missing_destination_returns_400(client):
    response = client.get("/journeys?origin=EUS")

    assert response.status_code == 400


def test_unknown_station_returns_404(client):
    response = client.get("/journeys?origin=EUS&destination=XYZ")

    assert response.status_code == 404
    assert "error" in response.json()


def test_no_journeys_between_real_stations_returns_empty_list(client):
    response = client.get("/journeys?origin=BTN&destination=CBG")

    assert response.status_code == 200
    assert response.json() == []
