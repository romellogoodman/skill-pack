# geojson-lint

Validates GeoJSON files against the parts of RFC 7946 that real-world exports
get wrong. We wrote it because the open-data portal kept accepting uploads
that then broke the map viewer: polygons that are not closed, coordinates in
lat/lon instead of lon/lat order, rings wound the wrong way.

    pip install geojson-lint
    geojson-lint parcels.geojson
    geojson-lint --format json parcels.geojson

Each problem is reported with a rule code, the JSON path of the offending
object and a message:

    parcels.geojson: GJ003 $.features[12].geometry: ring is not closed

Exit status is 1 if any error-level problem was found.

## Rules

| Code  | Level   | Checks                                                  |
|-------|---------|---------------------------------------------------------|
| GJ001 | error   | `type` is a known GeoJSON type                          |
| GJ002 | error   | positions are within lon [-180, 180] and lat [-90, 90]  |
| GJ003 | error   | polygon rings are closed and have at least 4 positions  |
| GJ004 | warning | exterior rings are counter-clockwise (right-hand rule)  |

## Development

    pip install -e ".[dev]"
    pytest
    ruff check .
