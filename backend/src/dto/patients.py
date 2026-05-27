from datetime import date
from enum import Enum
from pydantic import BaseModel


class PhoneType(str, Enum):
    mobile = "mobile"
    home = "home"
    work = "work"


class PatientsDto(BaseModel):
    first_name: str
    last_name: str
    dob: date
    email: str
    phone_type: PhoneType
    phone_number: str
    street_address: str
    city: str
    state: str
    last_visit: date|None = None
    zip_code: str

class PatientUpdateDto(BaseModel):
    first_name: str|None = None
    last_name: str|None = None
    dob: date|None = None
    email: str|None = None
    phone_type: PhoneType|None = None
    phone_number: str|None = None
    street_address: str|None = None
    city: str|None = None
    state: str|None = None
    last_visit: date|None = None
    zip_code: str|None = None
    conditions: str | None = None
    allergies: str | None = None