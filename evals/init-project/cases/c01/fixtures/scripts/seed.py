"""Insert a few sample links into the local database."""

from sqlmodel import Session

from linkshelf.db import engine, init_db
from linkshelf.models import Link

SAMPLES = [
    Link(url="https://fastapi.tiangolo.com", title="FastAPI docs", tags="docs,python"),
    Link(url="https://sqlmodel.tiangolo.com", title="SQLModel docs", tags="docs,python,sql"),
    Link(url="https://www.sqlite.org/lang.html", title="SQLite SQL reference", tags="sql"),
]

if __name__ == "__main__":
    init_db()
    with Session(engine) as session:
        session.add_all(SAMPLES)
        session.commit()
    print(f"seeded {len(SAMPLES)} links")
