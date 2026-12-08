help:
	@grep -E "^[a-z-]+:" Makefile

dev:
	uvicorn app.main:app --reload --port 8000

test:
	pytest -q

lint:
	ruff check .
	ruff format --check .

typecheck:
	mypy

migrate:
	alembic upgrade head

migration:
	alembic revision --autogenerate -m "$(m)"

downgrade:
	alembic downgrade -1
