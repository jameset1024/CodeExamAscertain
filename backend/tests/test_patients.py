from fastapi.testclient import TestClient
from faker import Faker

from main import app

client = TestClient(app)


def test_get_patient_list():
    response = client.get("/patients?page=1&limit=10")
    assert response.status_code == 200

    json = response.json()
    assert len(json["data"]) == 10
    assert 'total' in json
    assert json['pages'] > 1

def test_get_patient():
    response = client.get("/patients?page=1&limit=10")
    json = response.json()

    patient_id = json["data"][0]["id"]
    response = client.get(f"/patients/{patient_id}")
    assert response.status_code == 200

    json = response.json()
    assert 'id' in json

def test_create_patient_fail():
    response = client.post("/patients", json={"first_name": "John", "last_name": "Doe"})
    assert response.status_code == 422

def test_create_patient_success():
    faker = Faker()
    payload = {
        "first_name": faker.first_name(),
        "last_name": faker.last_name(),
        "email": faker.email(),
        "dob": "1990-01-01",
        "phone_type": faker.random_element(elements=["mobile", "home", "work"]),
        "phone_number": faker.phone_number(),
        "street_address": faker.street_address(),
        "city": faker.city(),
        "state": faker.state(),
        "zip_code": faker.zipcode()
    }

    response = client.post("/patients", json=payload)
    assert response.status_code == 201

def test_delete_patient():
    response = client.get("/patients")
    json = response.json()

    last_patient_id = json["data"][-1]["id"]
    response = client.delete(f"/patients/{last_patient_id}")
    assert response.status_code == 204

    response = client.get(f"/patients/{last_patient_id}")
    assert response.status_code == 404

def test_update_patient():
    response = client.get("/patients")
    json = response.json()
    patient_id = json["data"][0]["id"]

    response = client.put(f"/patients/{patient_id}", json={"first_name": "VeryUniqueFirstName"})
    assert response.status_code == 200

    result = response.json()
    assert result["first_name"] == "VeryUniqueFirstName"
