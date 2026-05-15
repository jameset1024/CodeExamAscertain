from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.models import init_db, close_db
from src.utils.logging import LoggingMiddleware

origins = [
    "http://localhost:5173"
]

@asynccontextmanager
async def lifespan(application: FastAPI):
    init_db()
    yield
    close_db()

def main():
    application = FastAPI(lifespan=lifespan)
    from src.controllers import routers
    for router in routers:
        application.include_router(router)

    return application

app = main()
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(LoggingMiddleware)