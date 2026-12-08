# gateway-ratelimit

Rate limiting for the Parcel API gateway. Mounted in front of every `/v1` route.

```js
import { rateLimit } from "@parcel/gateway-ratelimit";

app.use("/v1", rateLimit({ planFor: (apiKey) => accounts.planOf(apiKey) }));
```

Limits and per-route costs live in `config/limits.json`. Changing them needs a
gateway deploy; there is no per-customer override.

## Develop

```
npm test
```
