import { useState } from 'react';
import CatalogPage from './features/catalog/CatalogPage.jsx';
import CheckoutPage from './features/checkout/CheckoutPage.jsx';

export default function App() {
  const [basket, setBasket] = useState([]);
  const [view, setView] = useState('catalog');

  function addToBasket(product) {
    setBasket((lines) => {
      const existing = lines.find((line) => line.id === product.id);
      if (existing) {
        return lines.map((line) => (line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line));
      }
      return [...lines, { id: product.id, name: product.name, pricePence: product.pricePence, quantity: 1 }];
    });
  }

  if (view === 'checkout') {
    return <CheckoutPage basket={basket} onBack={() => setView('catalog')} onPaid={() => setBasket([])} />;
  }
  return <CatalogPage basketCount={basket.length} onAdd={addToBasket} onCheckout={() => setView('checkout')} />;
}
