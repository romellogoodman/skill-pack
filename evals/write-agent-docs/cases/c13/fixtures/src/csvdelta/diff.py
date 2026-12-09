from dataclasses import dataclass, field

Key = tuple[str, ...]
Row = dict[str, str]


@dataclass
class Delta:
    added: list[Row] = field(default_factory=list)
    removed: list[Row] = field(default_factory=list)
    changed: list[tuple[Row, Row]] = field(default_factory=list)

    @property
    def has_changes(self) -> bool:
        return bool(self.added or self.removed or self.changed)


def diff_rows(before: dict[Key, Row], after: dict[Key, Row]) -> Delta:
    delta = Delta()
    for k, row in after.items():
        if k not in before:
            delta.added.append(row)
        elif before[k] != row:
            delta.changed.append((before[k], row))
    for k, row in before.items():
        if k not in after:
            delta.removed.append(row)
    return delta
