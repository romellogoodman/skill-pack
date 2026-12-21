import { useEffect, useState } from 'react';
import { freeDeliveryThreshold } from '../checkout/totals.js';
import ProductGrid from './ProductGrid.jsx';
import { useProducts } from './useProducts.js';

export default function CatalogPage({ basketCount, onAdd, onCheckout }) {
  const { products, loading } = useProducts();
  const [light, setLight] = useState('any');
  const [shown, setShown] = useState([]);
  const [shownCount, setShownCount] = useState(0);

  useEffect(() => {
    const next = light === 'any' ? products : products.filter((product) => product.light === light);
    setShown(next);
  }, [products, light]);

  useEffect(() => {
    setShownCount(shown.length);
  }, [shown]);

  if (loading) return <p>Loading plants…</p>;

  return (
    <main>
      <h1>Greenstall Plants</h1>
      <label>
        Light{' '}
        <select value={light} onChange={(event) => setLight(event.target.value)}>
          <option value="any">Any</option>
          <option value="shade">Shade</option>
          <option value="bright">Bright</option>
        </select>
      </label>
      <p>
        {shownCount} plants · free delivery on orders over {freeDeliveryThreshold()}
      </p>
      <ProductGrid products={shown} onAdd={onAdd} />
      <button type="button" disabled={basketCount === 0} onClick={onCheckout}>
        Checkout ({basketCount})
      </button>
    </main>
  );
}
