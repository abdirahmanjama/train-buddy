def test_gets_station_by_code(client):
    response = client.get("/stations/EUS")

    assert response.status_code == 200
    assert response.json()["name"] == "London Euston"


def test_code_is_not_case_sensitive(client):
    response = client.get("/stations/eus")

    assert response.status_code == 200
    assert response.json()["code"] == "EUS"


def test_unknown_code_returns_404(client):
    response = client.get("/stations/XYZ")

    assert response.status_code == 404
    assert "error" in response.json()
