'use client';

import { useState } from 'react';

type Props = { productId: string; name: string };

export default function AddToBasket({ productId, name }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  function add() {
    const basket: Record<string, number> = JSON.parse(localStorage.getItem('larder:basket') ?? '{}');
    basket[productId] = (basket[productId] ?? 0) + quantity;
    localStorage.setItem('larder:basket', JSON.stringify(basket));
    setAdded(true);
  }

  return (
    <div>
      <label>
        Quantity{' '}
        <input
          type="number"
          min={1}
          max={12}
          value={quantity}
          onChange={(event) => {
            setQuantity(Number(event.target.value));
            setAdded(false);
          }}
        />
      </label>{' '}
      <button type="button" onClick={add}>
        Add to basket
      </button>
      <p role="status">{added ? `${quantity} × ${name} added to your basket.` : ''}</p>
    </div>
  );
}
