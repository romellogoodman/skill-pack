# Larder

Online shop for the Larder food co-op. Next.js 15, App Router.

    npm install
    npm run dev

## Data

Products are read from `data/products.json` through `lib/db.ts`. Members'
baskets live in the browser.

## Payments

The payment provider (Tillpoint) calls `POST /api/webhooks/payment` when a
payment settles or fails. The URL and the signing secret
(`TILLPOINT_WEBHOOK_SECRET`) are configured in the Tillpoint dashboard.
