from fastapi import HTTPException
from sqlmodel import Session, select

from src.dto.notes import NotesDto
from src.models import Notes, Patients


class NotesService:
    def __init__(self, session: Session):
        self.session = session

    def get(self, patient_id: int):
        self.check_patient_exists(patient_id)
        statement = select(Notes).where(Notes.patient_id == patient_id)
        return self.session.exec(statement).all()

    def delete(self, patient_id: int, note_id: int):
        self.check_patient_exists(patient_id)
        note = self.session.get(Notes, note_id)
        if not note:
            raise HTTPException(status_code=404, detail="Note not found")
        self.session.delete(note)
        self.session.commit()

    def post(self, patient_id: int, data: NotesDto):
        self.check_patient_exists(patient_id)
        note = Notes(
            patient_id=patient_id,
            note=data.note
        )

        self.session.add(note)
        self.session.commit()
        self.session.refresh(note)

        return note

    def check_patient_exists(self, patient_id: int):
        patient = self.session.get(Patients, patient_id)
        if not patient:
            raise HTTPException(status_code=404, detail="Patient not found")