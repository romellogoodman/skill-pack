test:
	pytest -q

lint:
	ruff check .

migrate:
	python manage.py migrate

makemigrations:
	python manage.py makemigrations

check-migrations:
	python manage.py makemigrations --check --dry-run

run:
	python manage.py runserver 8000
