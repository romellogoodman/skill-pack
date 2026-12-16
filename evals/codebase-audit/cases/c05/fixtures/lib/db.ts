import products from '@/data/products.json';

export type Product = {
  id: string;
  name: string;
  pricePence: number;
  category: string;
  image: string;
  description: string;
};

export async function listProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(id: string): Promise<Product | undefined> {
  return products.find((product) => product.id === id);
}

export async function markOrderPaid(orderId: string, paidAt: string): Promise<void> {
  console.log(`order ${orderId} paid at ${paidAt}`);
}

export async function markOrderFailed(orderId: string, reason: string): Promise<void> {
  console.log(`order ${orderId} failed: ${reason}`);
}
