# @ledgerline/flags

Feature flags for the Ledgerline web app. Flags live in `config/flags.json` and are
evaluated server-side on every request by `isEnabled(flagKey, user)`.

```js
import { isEnabled } from "@ledgerline/flags";
if (isEnabled("new-checkout", req.user)) { ... }
```

To change a rollout, edit `config/flags.json` and open a PR. `npm run check` validates the file;
`npm test` runs the tests.

See `src/rollout.js` for how a user is assigned to a rollout.
