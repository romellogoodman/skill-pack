.PHONY: install db-up dev test lint migrate

install:
	pip install -r requirements-dev.txt

db-up:
	docker compose up -d db

dev: db-up
	flask --app rota run --debug --port 5001

test: db-up
	pytest -q

lint:
	ruff check .

migrate: db-up
	flask --app rota db upgrade
