import { Link } from "react-router-dom";
import type { Product } from "../lib/products";

type Props = {
  product: Product;
  onQuickAdd: (product: Product) => void;
};

export function ProductCard({ product, onQuickAdd }: Props) {
  return (
    <article className="group relative rounded-lg border p-4 transition-all hover:shadow-lg">
      <Link to={`/products/${product.id}`} className="block focus-visible:ring-2">
        <img src={product.imageUrl} alt={product.name} className="aspect-square w-full object-cover" />
        <h3 className="mt-3 font-medium">{product.name}</h3>
      </Link>
      <p className="mt-1 text-sm text-gray-600">${product.price.toFixed(2)}</p>
      <button
        onClick={() => onQuickAdd(product)}
        className="absolute right-6 top-6 rounded-full bg-white p-2 shadow focus-visible:ring-2"
      >
        <svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" stroke="currentColor" /></svg>
      </button>
    </article>
  );
}
