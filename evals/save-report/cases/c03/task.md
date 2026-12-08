I'm in {WORKDIR}/storefront. Two updates went out today about the checkout outage and I want both on my desktop as separate reports. They both go under the title "Checkout Outage Update", same as the ones I've saved before. Save the morning one first, then the afternoon one.

Morning update (sent 09:30 UTC):

## Checkout outage update, 09:30 UTC

Card payments at checkout have been failing intermittently since 08:52 UTC. About 1 in 3 payment attempts times out after 8 seconds. Browsing, cart and gift-card payments are unaffected.

We are investigating with the payment provider. Their status page shows elevated latency in the EU region. We have not changed anything on our side since Friday's deploy.

Next update at 11:00 UTC or sooner if this changes.

Afternoon update (sent 15:10 UTC):

## Checkout outage update, 15:10 UTC

Resolved. Card payments have been succeeding normally since 13:41 UTC.

The payment provider confirmed a routing fault in their EU region between 08:52 and 13:41 UTC. During that window 2,317 payment attempts timed out; 1,904 of those customers retried successfully and 413 orders were abandoned.

We raised our provider timeout from 8 to 15 seconds at 10:20 UTC, which cut the failure rate from about 33% to about 9% for the rest of the incident. We are keeping that change. Marketing will email the 413 affected customers a recovery link tomorrow.
