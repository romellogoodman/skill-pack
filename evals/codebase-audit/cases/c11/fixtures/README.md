# parcelhub

The parcel desk API for the depot: log a parcel in, mark it collected, export
the day's list.

    npm install
    cp .env.example .env
    npm start

| route                        | what                                  |
|------------------------------|---------------------------------------|
| `GET /health`                | liveness                              |
| `GET /parcels`               | every parcel                          |
| `POST /parcels`              | log a parcel in (`recipient`, `bay`)  |
| `POST /parcels/:id/collect`  | mark as collected                     |
| `GET /export.csv`            | the list as CSV                       |

`npm run seed` posts a dozen sample parcels to a running server.
`npm test` runs the suite (Node's built-in runner, no setup needed).
