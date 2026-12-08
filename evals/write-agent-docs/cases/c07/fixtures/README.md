# Fieldnotes

Offline-first note taking for field ecologists. A surveyor records
observations (species, count, GPS position, free text) on a tablet with no
signal; notes sync to the server when the device is back online, and the team
lead reviews them on the web.

## Apps

- `apps/web` - the review dashboard
- `apps/api` - sync and query API
- `apps/mobile` - React Native capture app
- `packages/shared` - types shared between the apps

## Getting started

    yarn install
    yarn dev

Run the tests with `yarn test`.
