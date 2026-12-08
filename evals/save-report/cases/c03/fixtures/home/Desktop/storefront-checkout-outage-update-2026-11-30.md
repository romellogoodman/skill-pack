---
title: "Checkout Outage Update"
date: 2026-11-30
tags: [checkout, incident, cdn, cache-purge]
directory: "/Users/priya/code/storefront"
branch: main
---

## Checkout outage update — 30 Nov

A bad cache purge left the checkout bundle 404ing for about 12 minutes
(14:02–14:14 UTC). Re-deploying the bundle fixed it. No orders were lost;
roughly 90 carts saw an error page and were able to retry.
