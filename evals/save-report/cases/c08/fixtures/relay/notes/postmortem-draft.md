# Postmortem: duplicate webhook deliveries on 3 December

## What happened

Between 09:40 and 11:15 UTC on 3 December, 1,284 partner webhooks were
delivered to downstream queues more than once. The worst-affected partner
received the same `invoice.paid` event four times.

## Why

The consumer acknowledges a message only after `deliver()` returns. A slow
downstream queue pushed delivery time past the 30 second visibility timeout,
so the broker handed the same message to a second consumer while the first
was still working on it.

| Stage                | Normal | During incident |
|----------------------|--------|-----------------|
| deliver() p95        | 1.8 s  | 41 s            |
| Visibility timeout   | 30 s   | 30 s            |
| Duplicate deliveries | 0      | 1,284           |

## What we changed

1. Visibility timeout raised from 30 s to 120 s.
2. Consumers now extend the timeout every 20 s while a delivery is in flight.
3. Downstream handlers dedupe on `event_id` for 24 hours.

## Still open

- Partners were not told which events were duplicated; support needs the list.
- No alert fires when deliver() p95 goes above the visibility timeout.
