import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import AddToBasket from '@/components/AddToBasket';
import { getProduct } from '@/lib/db';
import { formatPrice } from '@/lib/format';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  return { title: product?.name ?? 'Not found' };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <main>
      <Image src={product.image} alt="" width={480} height={360} />
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>{formatPrice(product.pricePence)}</p>
      <AddToBasket productId={product.id} name={product.name} />
    </main>
  );
}
