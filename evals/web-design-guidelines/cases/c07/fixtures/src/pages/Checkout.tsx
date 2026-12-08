import { useState } from "react";
import { LockIcon, MinusIcon, PlusIcon } from "../icons";
import { useCart } from "../hooks/useCart";
import { submitOrder } from "../api/orders";

export default function Checkout() {
  const { items, setQuantity, total } = useCart();
  const [email, setEmail] = useState("");
  const [card, setCard] = useState("");
  const [promo, setPromo] = useState("");
  const [promoOpen, setPromoOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      await submitOrder({ email, card, promo, items });
    } catch {
      setStatus("error");
      setMessage("Payment could not be processed.");
    }
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold">
        <LockIcon className="mr-2 inline size-5" />
        Secure Checkout
      </h1>

      <h4 className="mt-6 text-lg font-medium">Your Order</h4>
      <ul className="divide-y">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-4 py-3">
            <img src={item.imageUrl} width={64} height={64} className="rounded" />
            <span className="min-w-0 flex-1 truncate">{item.name}</span>
            <button
              type="button"
              onClick={() => setQuantity(item.id, item.quantity - 1)}
              className="rounded border p-1 hover:bg-gray-100 focus-visible:ring-2"
            >
              <MinusIcon className="size-4" />
            </button>
            <span className="tabular-nums">{item.quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity(item.id, item.quantity + 1)}
              className="rounded border p-1 hover:bg-gray-100 focus-visible:ring-2"
            >
              <PlusIcon className="size-4" />
            </button>
          </li>
        ))}
      </ul>

      <div
        role="button"
        onClick={() => setPromoOpen(!promoOpen)}
        className="mt-4 cursor-pointer text-sm text-blue-700 underline"
      >
        Have a promo code?
      </div>
      {promoOpen && (
        <input
          name="promo"
          value={promo}
          onChange={(e) => setPromo(e.target.value)}
          placeholder="Promo code"
          className="mt-2 rounded border px-3 py-2"
        />
      )}

      <form onSubmit={placeOrder} className="mt-6 space-y-4">
        <div>
          <label htmlFor="checkout-email" className="block text-sm font-medium">
            Email
          </label>
          <input
            id="checkout-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2 focus-visible:ring-2"
          />
        </div>

        <div>
          <span className="block text-sm font-medium">Card Number</span>
          <input
            name="cc-number"
            inputMode="numeric"
            autoComplete="cc-number"
            value={card}
            onChange={(e) => setCard(e.target.value)}
            placeholder="1234 5678 9012 3456"
            className="mt-1 w-full rounded border px-3 py-2 focus-visible:ring-2"
          />
        </div>

        {status === "error" && <div className="text-sm text-red-700">{message}</div>}

        <button
          type="submit"
          className="w-full rounded bg-black px-4 py-3 text-white hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-offset-2"
        >
          {status === "submitting" ? "Processing..." : "Pay $" + total.toFixed(2)}
        </button>
      </form>
    </main>
  );
}
