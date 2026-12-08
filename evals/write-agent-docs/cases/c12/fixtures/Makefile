.PHONY: export lint test deploy

export:
	./bin/run_export.sh

lint:
	shellcheck bin/*.sh
	ruff check lib tests

test:
	python -m pytest tests -q

deploy:
	./bin/deploy.sh production
