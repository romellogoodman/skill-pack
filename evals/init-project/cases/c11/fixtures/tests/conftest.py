import os

import pytest

from rota import create_app, db

TEST_DB = os.environ.get(
    "TEST_DATABASE_URL", "postgresql+psycopg://rota:rota@localhost:5433/rota"
)


@pytest.fixture
def app():
    app = create_app({"TESTING": True, "SQLALCHEMY_DATABASE_URI": TEST_DB})
    with app.app_context():
        db.create_all()
        yield app
        db.session.remove()
        db.drop_all()


@pytest.fixture
def client(app):
    return app.test_client()
