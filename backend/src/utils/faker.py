from faker import Faker
from sqlalchemy import text
from sqlmodel import Session
from ..models import Patients, Notes, get_engine


class FakerFactory:
    def __init__(self, seed: int):
        self.seed = seed
        self.faker = Faker()
        self.session = Session(get_engine())

    def generate(self):
        self.truncate_tables()

        for _ in range(self.seed):
            patient = Patients(
                first_name=self.faker.first_name(),
                last_name=self.faker.last_name(),
                dob=self.faker.date_of_birth(),
                phone_type=self.faker.random_element(elements=['mobile', 'home', 'work']),
                phone_number=self.faker.phone_number(),
                email=self.faker.email(),
                street_address=self.faker.street_address(),
                last_visit=self.faker.date_time_between(start_date="-1y", end_date="now"),
                city=self.faker.city(),
                state=self.faker.state(),
                zip_code=self.faker.zipcode(),
                status=self.faker.random_element(elements=['active', 'inactive']),
                conditions=",".join(self.faker.random_choices(elements=["asthma", "heart disease", "diabetes", "high blood pressure", "allergies"])),
                allergies=",".join(self.faker.random_choices(elements=["penicillin", "shellfish", "nuts", "sulfa drugs", "aspirin"])),
                blood_type=self.faker.random_element(elements=['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']),
            )
            self.session.add(patient)
            self.session.flush()
            self.create_notes(patient.id)
        self.session.commit()
        self.session.close()

    def create_notes(self, patient_id: int):
        for _ in range(self.faker.random_int(min=1, max=5)):
            note = Notes(
                patient_id=patient_id,
                note=self.faker.paragraph(nb_sentences=self.faker.random_int(min=2,max=4)),
            )
            self.session.add(note)

    def truncate_tables(self):
        self.session.execute(text("TRUNCATE TABLE notes, patients RESTART IDENTITY CASCADE"))
        self.session.commit()