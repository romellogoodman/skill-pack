# @northwind/invoice-pdf

Turns an `Invoice` object into a PDF. Used by the billing service and by the
back-office "download invoice" button, so both produce byte-for-byte the same
document.

```ts
import { renderInvoice } from "@northwind/invoice-pdf";

const pdf: Buffer = await renderInvoice(invoice, { template: "standard" });
```
