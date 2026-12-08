import os

from flask import Flask
from flask_migrate import Migrate
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()
migrate = Migrate()

DEFAULT_DB = "postgresql+psycopg://rota:rota@localhost:5433/rota"


def create_app(config: dict | None = None) -> Flask:
    app = Flask(__name__)
    app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL", DEFAULT_DB)
    if config:
        app.config.update(config)

    db.init_app(app)
    migrate.init_app(app, db)

    from rota.views import bp

    app.register_blueprint(bp)
    return app
