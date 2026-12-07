def test_returns_the_cheapest_journey(client):
    response = client.get("/journeys/cheapest?origin=EUS&destination=MAN")

    assert response.status_code == 200
    journey = response.json()
    assert journey["price"]["amount"] == 5699
    assert journey["departAt"] == "2027-01-13T15:15:00Z"


def test_returns_a_single_journey_with_duration(client):
    journey = client.get("/journeys/cheapest?origin=EUS&destination=MAN").json()

    assert isinstance(journey, dict)
    assert journey["durationMinutes"] == 127


def test_skips_cancelled_journeys(client):
    # The cheapest train from Manchester to Leeds on 12 January is cancelled.
    journey = client.get("/journeys/cheapest?origin=MAN&destination=LDS&date=2027-01-12").json()

    assert journey["isCancelled"] is False
    assert journey["price"]["amount"] == 2349


def test_ties_go_to_the_earlier_departure(client):
    journey = client.get("/journeys/cheapest?origin=MAN&destination=LDS&date=2027-01-12").json()

    assert journey["departAt"] == "2027-01-12T10:00:00Z"


def test_returns_404_when_everything_is_cancelled(client):
    response = client.get("/journeys/cheapest?origin=LDS&destination=MAN&date=2027-01-13")

    assert response.status_code == 404
    assert "error" in response.json()


def test_returns_404_when_there_are_no_journeys(client):
    response = client.get("/journeys/cheapest?origin=BTN&destination=CBG")

    assert response.status_code == 404
    assert "error" in response.json()


def test_missing_destination_returns_400(client):
    response = client.get("/journeys/cheapest?origin=EUS")

    assert response.status_code == 400


def test_unknown_station_returns_404(client):
    response = client.get("/journeys/cheapest?origin=XYZ&destination=MAN")

    assert response.status_code == 404
    assert "error" in response.json()
