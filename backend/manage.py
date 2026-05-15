import typer
from sqlmodel import SQLModel

from src.models import init_db
from src.utils.faker import FakerFactory

app = typer.Typer(no_args_is_help=True)

@app.command()
def seed(count: int = 15):
    init_db()
    faker = FakerFactory(seed=count)
    faker.generate()

if __name__ == "__main__":
    app()