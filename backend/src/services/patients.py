from datetime import date
from math import ceil

from groq import Groq
from fastapi import HTTPException
from sqlmodel import Session, select

from src.dto.patients import PatientsDto, PatientUpdateDto
from src.models import Notes, Patients


class PatientService:
    def __init__(self, session: Session):
        self.session = session

    def list(self, page, limit, order_by, order_type):
        column = getattr(Patients, order_by)
        sort = column.desc() if order_type == "desc" else column.asc()
        statement = select(Patients).order_by(sort)
        skip = (page - 1) * limit
        items = self.session.exec(statement).all()

        return {
            "page": page,
            "total": len(items),
            "limit": limit,
            "pages": ceil(len(items) / limit),
            "data": items[skip:skip + limit]
        }

    def get(self, patient_id: int):
        patient = self.session.get(Patients, patient_id)
        if not patient:
            raise HTTPException(status_code=404, detail="Patient not found")
        return patient

    def post(self, data: PatientsDto):
        patient = Patients(**data.__dict__)
        self.session.add(patient)
        self.session.commit()
        self.session.refresh(patient)

        return patient

    def delete(self, patient_id: int):
        patient = self.session.get(Patients, patient_id)
        if not patient:
            raise HTTPException(status_code=404, detail="Patient not found")
        self.session.delete(patient)
        self.session.commit()

    def update(self, patient_id: int, items: PatientUpdateDto):
        patient = self.session.get(Patients, patient_id)
        if not patient:
            raise HTTPException(status_code=404, detail="Patient not found")

        patient.sqlmodel_update( items.model_dump(exclude_none=True) )
        self.session.commit()
        self.session.refresh(patient)

        return patient

    def get_summary(self, patient_id: int):
        patient = self.get(patient_id)
        notes = self.session.exec(select(Notes).where(Notes.patient_id == patient_id)).all()

        today = date.today()
        age = today.year - patient.dob.year - (
            (today.month, today.day) < (patient.dob.month, patient.dob.day)
        )

        notes_text = "\n".join(f"- {n.note}" for n in notes) if notes else "No notes on file."

        prompt = f"""Patient Profile:
Name: {patient.full_name}
Age: {age} years old
Blood Type: {patient.blood_type or "Unknown"}
Status: {patient.status}
Conditions: {patient.conditions or "None reported"}
Allergies: {patient.allergies or "None reported"}
Last Visit: {patient.last_visit or "N/A"}

Clinical Notes:
{notes_text}

Create a concise clinical summary that includes:
1. Basic patient identifiers (name, age, blood type)
2. A coherent narrative synthesized from the clinical notes
3. Key clinical information (active conditions, known allergies)"""

        client = Groq()
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            max_tokens=1024,
            messages=[
                {"role": "system", "content": "You are a clinical documentation assistant. Create clear, professional patient summaries suitable for healthcare providers. Write in plain prose only — no markdown, no bullet points, no headers, no bold or italic formatting."},
                {"role": "user", "content": prompt},
            ],
        )

        summary = response.choices[0].message.content
        return {"patient_id": patient_id, "summary": summary}