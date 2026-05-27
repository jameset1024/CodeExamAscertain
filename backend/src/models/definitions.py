from datetime import date, datetime
from sqlmodel import SQLModel, Field, Relationship


class Patients(SQLModel, table=True):
    id: int = Field(primary_key=True, default=None, index=True)
    first_name: str = Field(max_length=100, index=True)
    last_name: str = Field(max_length=100)
    dob: date = Field()
    email: str = Field(max_length=100, index=True, unique=True)
    phone_type: str = Field(max_length=100)
    phone_number: str = Field(max_length=100)
    street_address: str = Field(max_length=100)
    city: str = Field(max_length=100)
    state: str = Field(max_length=100)
    zip_code: str = Field(max_length=100)
    encounters: list[Encounters] = Relationship(back_populates="patient")
    notes: list[Notes] = Relationship(back_populates="patient")
    status: str = Field(default="active")
    conditions: str | None = Field(default=None)
    allergies: str | None = Field(default=None)
    blood_type: str | None = Field(default=None)
    last_visit: date | None = Field(default=None)
    created_at: datetime = Field(default_factory=datetime.now)

    @property
    def full_name(self) -> str:
        return f"{self.first_name} {self.last_name}"


class Notes(SQLModel, table=True):
    id: int = Field(primary_key=True, default=None, index=True)
    patient_id: int = Field(foreign_key="patients.id")
    patient: Patients | None = Relationship(back_populates="notes")
    note: str
    encounter_id: int | None = Field(foreign_key="encounters.id")
    encounters: Encounters = Relationship(back_populates="notes")
    created_at: datetime = Field(default_factory=datetime.now)

class Encounters(SQLModel, table=True):
    id: int = Field(primary_key=True, default=None, index=True)
    patient_id: int = Field(foreign_key="patients.id")
    patient: Patients = Relationship(back_populates="encounters")
    notes: list[Notes] = Relationship(back_populates="encounters")
    reason: str
    datetime: date