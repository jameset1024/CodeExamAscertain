from fastapi import APIRouter, Depends, status
from sqlmodel import Session

from src.dto.notes import NotesDto
from src.models import get_db_session
from src.services.notes import NotesService

notes_router = APIRouter(tags=["Notes"])

@notes_router.get("/patient/{patient_id}/notes")
def get_notes(patient_id: int, session: Session = Depends(get_db_session)):
    return NotesService(session).get(patient_id)

@notes_router.post("/patient/{patient_id}/notes")
def create_note(patient_id: int, data: NotesDto, session: Session = Depends(get_db_session)):
    return NotesService(session).post(patient_id, data)

@notes_router.delete("/patient/{patient_id}/note/{note_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_note(patient_id: int, note_id: int, session: Session = Depends(get_db_session)):
    NotesService(session).delete(patient_id, note_id)
