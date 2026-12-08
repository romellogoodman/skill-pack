#!/usr/bin/env bash
# Nightly export: dump yesterday's orders and the current inventory snapshot
# to CSV and upload both to the exports bucket.
set -euo pipefail

: "${WAREHOUSE_DSN:?WAREHOUSE_DSN must be set}"
: "${EXPORT_BUCKET:?EXPORT_BUCKET must be set}"

here="$(cd "$(dirname "$0")/.." && pwd)"
day="${1:-$(date -u -d 'yesterday' +%F)}"
out="$(mktemp -d)"
trap 'rm -rf "$out"' EXIT

python "$here/lib/export_orders.py" --day "$day" --out "$out/orders_${day}.csv"
python "$here/lib/export_inventory.py" --out "$out/inventory_${day}.csv"

for file in "$out"/*.csv; do
  python "$here/lib/upload.py" "$file" "s3://${EXPORT_BUCKET}/daily/${day}/$(basename "$file")"
done

echo "export for ${day} complete"
