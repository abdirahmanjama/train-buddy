def search(client, query):
    return client.get(f"/journeys?origin=EUS&destination=MAN&{query}")


def test_journeys_include_duration_in_minutes(client):
    journeys = search(client, "date=2027-01-11").json()

    assert [journey["durationMinutes"] for journey in journeys] == [159, 136, 155, 126]


def test_max_changes_zero_returns_direct_trains_only(client):
    journeys = search(client, "maxChanges=0").json()

    assert len(journeys) == 6
    assert all(journey["changes"] == 0 for journey in journeys)


def test_sort_by_price(client):
    journeys = search(client, "sort=price").json()
    prices = [journey["price"]["amount"] for journey in journeys]

    assert prices == sorted(prices)
    assert prices[0] == 5699


def test_sort_by_price_breaks_ties_with_departure(client):
    journeys = search(client, "date=2027-01-11&sort=price").json()

    assert [journey["departAt"] for journey in journeys[:2]] == [
        "2027-01-11T08:45:00Z",
        "2027-01-11T09:30:00Z",
    ]


def test_sort_by_duration(client):
    journeys = search(client, "sort=duration").json()
    durations = [journey["durationMinutes"] for journey in journeys]

    assert durations == sorted(durations)
    assert durations[0] == 126


def test_default_sort_is_departure(client):
    default = search(client, "")
    by_departure = search(client, "sort=departure")

    assert by_departure.status_code == 200
    assert "durationMinutes" in by_departure.json()[0]
    assert default.json() == by_departure.json()


def test_unknown_sort_returns_400(client):
    response = search(client, "sort=cheapest")

    assert response.status_code == 400
    assert "error" in response.json()


def test_negative_max_changes_returns_400(client):
    assert search(client, "maxChanges=-1").status_code == 400


def test_non_numeric_max_changes_returns_400(client):
    assert search(client, "maxChanges=lots").status_code == 400
