from fastapi import APIRouter, Depends, status
from sqlmodel import Session

from src.dto.patients import PatientsDto, PatientUpdateDto
from src.models import get_db_session
from src.services.patients import PatientService

patient_router = APIRouter(tags=["Patients"])

@patient_router.get("/patients")
def get_patients(page: int = 1, limit: int = 100, order_by: str = "id", order_type: str = "asc", session: Session = Depends(get_db_session)):
    return PatientService(session).list(page, limit, order_by, order_type)

@patient_router.post("/patients", status_code=status.HTTP_201_CREATED)
def create_patient(data: PatientsDto, session: Session = Depends(get_db_session)):
    return PatientService(session).post(data)

@patient_router.get("/patients/{patient_id}")
def get_patient(patient_id: int, session: Session = Depends(get_db_session)):
    return PatientService(session).get(patient_id)

@patient_router.put("/patients/{patient_id}")
def update_patient(patient_id: int, data: PatientUpdateDto, session: Session = Depends(get_db_session)):
    return PatientService(session).update(patient_id, data)

@patient_router.delete("/patients/{patient_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_patient(patient_id: int, session: Session = Depends(get_db_session)):
    PatientService(session).delete(patient_id)

@patient_router.get("/patients/{patient_id}/summary")
def get_patient_summary(patient_id: int, session: Session = Depends(get_db_session)):
    return PatientService(session).get_summary(patient_id)
