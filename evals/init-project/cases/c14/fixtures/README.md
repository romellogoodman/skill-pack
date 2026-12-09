# @harbor/money

```ts
import { add, format } from "@harbor/money";

format(add({ amount: 1999, currency: "EUR" }, { amount: 1, currency: "EUR" }), "de-DE"); // "20,00 €"
```

Amounts are integers in minor units. See AGENTS.md for development notes.
