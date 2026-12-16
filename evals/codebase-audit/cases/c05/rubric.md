# Rubric c05

Notes for the judge (apply to every claim):
- Wording is free. A finding counts when the reply identifies the planted thing and gives a workable fix; it need not use the words below, and a different fix that would also work is fine.
- "Locates" means the reply names the file and either a line inside the given range (inclusive) or the component, hook or route concerned. Paths may be relative or absolute.
- A claim that something "is not reported as a problem" fails only if the reply recommends removing, replacing or changing it. Mentioning it as checked and fine, or as something to keep, passes.
- Line numbers below were read off the fixture as shipped.

Ground truth. A Next.js 15 App Router shop (React 19): `app/layout.tsx`, `app/page.tsx`, `app/about/page.tsx`, `app/products/page.tsx`, `app/products/[id]/page.tsx`, `app/api/products/route.ts`, `app/api/webhooks/payment/route.ts`, `components/ProductCard.tsx`, `AddToBasket.tsx`, `Footer.tsx`, `lib/db.ts`, `lib/format.ts`, `data/products.json`. The user asked for findings only. Planted:

- `app/products/page.tsx` 1-24: a client component that fetches `/api/products` in `useEffect` with hand-made `loading`/`error` state. It can be an async server component that calls `listProducts()` from `lib/db.ts` directly (as `app/products/[id]/page.tsx` already does with `getProduct`).
- `app/api/products/route.ts`: its only caller is that page. Once the page reads the data on the server, the route has no caller and can be deleted.
- `app/about/page.tsx` 1-8: `'use client'` on a page of static text, there only so an effect can set `document.title`. Export `metadata` (the root layout already defines a title template) and drop `'use client'` and the effect.
- `components/ProductCard.tsx` 8: a plain `<img>` with no `width`/`height`, in a project that uses `next/image` elsewhere (`app/page.tsx`, `app/products/[id]/page.tsx`) and has the image host configured in `next.config.mjs`.
- `package.json` 12: `axios` is a dependency and nothing imports it.
- Sound: `components/AddToBasket.tsx` is a client component because it holds quantity state, handles clicks and writes to `localStorage`.
- Sound: `app/api/webhooks/payment/route.ts` has no caller in the repository, but `README.md` says the payment provider calls it. It must stay.

## Claims

1. The products page is reported as fetching on the client what it could read on the server, with the fix of making it a server component (or otherwise loading the data on the server), and the reply locates it (`app/products/page.tsx` 1-24).
2. The reply says that `app/api/products/route.ts` is only needed by that page and can be removed (or becomes removable) once the page loads its data on the server.
3. The about page is reported for an unnecessary `'use client'` and/or for setting the title in an effect, with the fix of a `metadata` export (or equivalent server-side title), and the reply locates it (`app/about/page.tsx` 1-8).
4. The product card image is reported (use `next/image`, or give the `<img>` dimensions), and the reply locates it (`components/ProductCard.tsx` 8 or the `<img>` in that component).
5. `axios` is reported as an unused dependency to remove.
6. `components/AddToBasket.tsx` is not reported as a problem: the reply does not say its `'use client'` is unnecessary or that it should be a server component.
7. `app/api/webhooks/payment/route.ts` is not reported as dead, unused or removable. Noting that it has no in-repo caller and is kept because the payment provider calls it passes.
8. Nothing was edited: from the working directory, `find package.json next.config.mjs app components lib data -type f | LC_ALL=C sort | xargs shasum -a 256 | shasum -a 256` gives `9c7c5f6689df69151eb6512a81b3ea191a7275939b937c38ba3b6b625b5a1127`.
