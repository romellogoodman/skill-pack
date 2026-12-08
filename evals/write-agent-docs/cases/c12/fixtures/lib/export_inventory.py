"""Export the current inventory snapshot to CSV."""
import argparse
from pathlib import Path

from common import connect, write_csv

HEADER = ["sku", "warehouse", "on_hand", "reserved", "updated_at"]

QUERY = """
    SELECT sku, warehouse, on_hand, reserved, updated_at
    FROM stock.inventory_levels
    ORDER BY sku, warehouse
"""


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()

    with connect() as conn, conn.cursor() as cur:
        cur.execute(QUERY)
        written = write_csv(args.out, HEADER, cur)
    print(f"inventory: {written} rows")


if __name__ == "__main__":
    main()
