import os

from sqlalchemy import Engine

from .definitions import Notes, Patients
from sqlmodel import create_engine, Session

postgres_db_url = f"postgresql://{os.environ.get('DB_USERNAME')}:{os.environ.get('DB_PASSWORD')}@{os.environ.get('DB_HOST')}:5432/{os.environ.get('DB_NAME')}"
db_engine = None

def init_db() -> Engine:
    global db_engine
    db_engine = create_engine(postgres_db_url)
    return db_engine

def close_db():
    global db_engine
    if db_engine:
        db_engine.dispose()
        db_engine = None

def get_engine() -> Engine:
    return db_engine

def get_db_session():
    with Session(db_engine) as session:
        yield session