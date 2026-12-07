def test_lists_every_station(client):
    response = client.get("/stations")

    assert response.status_code == 200
    assert len(response.json()) == 14


def test_stations_are_sorted_by_name(client):
    names = [station["name"] for station in client.get("/stations").json()]

    assert names == sorted(names)
    assert names[0] == "Birmingham New Street"


def test_stations_use_camel_case_fields(client):
    station = client.get("/stations").json()[0]

    assert set(station) == {"id", "name", "code", "countryCode", "latitude", "longitude"}


def test_search_filters_by_name(client):
    names = [station["name"] for station in client.get("/stations?search=london").json()]

    assert names == ["London Euston", "London King's Cross", "London Paddington"]


def test_search_ignores_case(client):
    lower = client.get("/stations?search=london")
    upper = client.get("/stations?search=LONDON")

    assert upper.status_code == 200
    assert len(upper.json()) == 3
    assert lower.json() == upper.json()


def test_search_with_no_matches_returns_empty_list(client):
    response = client.get("/stations?search=hogwarts")

    assert response.status_code == 200
    assert response.json() == []
