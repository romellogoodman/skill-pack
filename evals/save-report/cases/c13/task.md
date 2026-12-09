I'm in {WORKDIR}/hearth. Can you save the upgrade write-up to my desktop? I want to hand it to whoever is on deploy duty next week. Here it is again:

## Django 4.2 → 5.2 upgrade on develop

The upgrade is done on `develop` and the test suite passes (412 tests, 0 failures). Two settings had to change; nothing in the booking code itself needed touching.

### What changed

1. `Django>=4.2,<4.3` became `Django>=5.2,<5.3` in `pyproject.toml`.
2. `DEFAULT_FILE_STORAGE` and `STATICFILES_STORAGE` were removed in 5.1, so both moved into the new `STORAGES` dict:

```python
STORAGES = {
    "default": {"BACKEND": "django.core.files.storage.FileSystemStorage"},
    "staticfiles": {"BACKEND": "django.contrib.staticfiles.storage.ManifestStaticFilesStorage"},
}
```

---

### What to watch after deploy

- Django 5.x drops support for PostgreSQL 12. Production is on 14, staging is still on 12 and has to be upgraded first.
- `USE_TZ` now defaults to `True`. We already set it explicitly, so nothing changes, but the two management scripts in `ops/` that build naive datetimes will log warnings.
- Admin pages use the new `<search>` landmark; the screen-reader check from March should be rerun.

---

Rollback is a single revert of the upgrade commit on `develop`; there are no migrations in this change.
