import sys

import click

from .diff import diff_rows
from .read import read_keyed
from .render import render_text, render_json


@click.command()
@click.argument("old", type=click.Path(exists=True, dir_okay=False))
@click.argument("new", type=click.Path(exists=True, dir_okay=False))
@click.option("--key", "keys", multiple=True, required=True, help="Column(s) that identify a row.")
@click.option("--json", "as_json", is_flag=True, help="Emit JSON instead of text.")
def main(old: str, new: str, keys: tuple[str, ...], as_json: bool) -> None:
    try:
        before = read_keyed(old, keys)
        after = read_keyed(new, keys)
    except ValueError as exc:
        click.echo(f"error: {exc}", err=True)
        sys.exit(2)
    delta = diff_rows(before, after)
    click.echo(render_json(delta) if as_json else render_text(delta))
    sys.exit(1 if delta.has_changes else 0)
