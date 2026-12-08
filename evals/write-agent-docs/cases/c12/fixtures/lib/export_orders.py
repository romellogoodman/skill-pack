"""Export one day's orders to CSV."""
import argparse
from datetime import date
from pathlib import Path

from common import connect, day_bounds, write_csv

HEADER = ["order_id", "customer_id", "placed_at", "status", "total", "currency", "is_gift"]

QUERY = """
    SELECT order_id, customer_id, placed_at, status, total, currency, is_gift
    FROM sales.orders
    WHERE placed_at >= %s AND placed_at < %s
    ORDER BY placed_at, order_id
"""


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--day", type=date.fromisoformat, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()

    start, end = day_bounds(args.day)
    with connect() as conn, conn.cursor() as cur:
        cur.execute(QUERY, (start, end))
        written = write_csv(args.out, HEADER, cur)
    print(f"orders: {written} rows for {args.day}")


if __name__ == "__main__":
    main()
