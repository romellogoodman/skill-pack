# Testing

- Tests live next to each app in `<app>/tests/` and run with `make test`
  (pytest + pytest-django). They need a local Postgres; the settings default
  to `postgres://localhost/clinicbook`.
- Mark anything that touches the ORM with `@pytest.mark.django_db`.
- Build objects with the model classes or factory-boy factories, not JSON
  fixtures; the fixtures we used to have drifted from the schema.
- Reminder-sending code must be tested with the SMS client mocked. Tests never
  send real texts.
