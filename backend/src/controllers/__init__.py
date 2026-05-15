from .health import health_router
from .notes import notes_router
from .patients import patient_router

routers = [
    patient_router,
    health_router,
    notes_router
]