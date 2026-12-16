import Link from 'next/link';
import type { Product } from '@/lib/db';
import { formatPrice } from '@/lib/format';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <img src={product.image} alt="" />
      <h2>
        <Link href={`/products/${product.id}`}>{product.name}</Link>
      </h2>
      <p>{formatPrice(product.pricePence)}</p>
    </article>
  );
}
