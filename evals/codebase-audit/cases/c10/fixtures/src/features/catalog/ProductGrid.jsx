import { useEffect, useState } from 'react';
import { formatPrice } from '../checkout/totals.js';

function columnsFor(width) {
  if (width < 480) return 1;
  if (width < 900) return 2;
  return 4;
}

export default function ProductGrid({ products, onAdd }) {
  const [columns, setColumns] = useState(columnsFor(window.innerWidth));

  useEffect(() => {
    const onResize = () => setColumns(columnsFor(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <ul style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 16, padding: 0, listStyle: 'none' }}>
      {products.map((product) => (
        <li key={product.id}>
          <img src={product.image} alt={product.name} />
          <h2>{product.name}</h2>
          <p>{formatPrice(product.pricePence)}</p>
          <button type="button" onClick={() => onAdd(product)}>
            Add to basket
          </button>
        </li>
      ))}
    </ul>
  );
}
