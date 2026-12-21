import { useMemo, useState } from "react";

export type CartItem = {
  id: string;
  name: string;
  imageUrl: string;
  priceCents: number;
  quantity: number;
};

export function useCart(initial: CartItem[] = []) {
  const [items, setItems] = useState<CartItem[]>(initial);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + (item.priceCents * item.quantity) / 100, 0),
    [items],
  );

  function setQuantity(id: string, quantity: number) {
    setItems((prev) =>
      prev.flatMap((item) => (item.id !== id ? [item] : quantity > 0 ? [{ ...item, quantity }] : [])),
    );
  }

  return { items, setQuantity, total };
}
