import type { CartItem } from "../hooks/useCart";

export type OrderRequest = {
  email: string;
  card: string;
  promo: string;
  items: CartItem[];
};

export async function submitOrder(order: OrderRequest): Promise<{ orderId: string }> {
  const res = await fetch("/api/orders", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(order),
  });
  if (!res.ok) throw new Error(String(res.status));
  return res.json();
}
