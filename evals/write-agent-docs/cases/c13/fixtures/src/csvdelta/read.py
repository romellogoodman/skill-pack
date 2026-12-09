import csv


def read_keyed(path: str, keys: tuple[str, ...]) -> dict[tuple[str, ...], dict[str, str]]:
    with open(path, newline="", encoding="utf-8") as fh:
        reader = csv.DictReader(fh)
        missing = [k for k in keys if k not in (reader.fieldnames or [])]
        if missing:
            raise ValueError(f"{path}: missing key column(s) {', '.join(missing)}")
        rows: dict[tuple[str, ...], dict[str, str]] = {}
        for row in reader:
            k = tuple(row[c] for c in keys)
            if k in rows:
                raise ValueError(f"{path}: duplicate key {k}")
            rows[k] = row
        return rows
