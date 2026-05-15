from pydantic import BaseModel


class NotesDto(BaseModel):
    note: str
