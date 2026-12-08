# parcel-tracker

Internal API behind the "Where is my order?" page. Each carrier (UPS, DHL)
reports shipment status in its own vocabulary; this service polls them and
exposes one normalised status per shipment so the storefront and the support
tool do not each need to understand every carrier.

## Running locally

    pip install -e ".[dev]"
    docker compose up -d db
    make migrate
    make dev

## Tests

The tests run against the Postgres container from `docker-compose.yml`
(port 5433), so start it first:

    docker compose up -d db
    make test
