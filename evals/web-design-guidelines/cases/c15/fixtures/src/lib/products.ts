export type Product = {
  id: string;
  name: string;
  category: "shirts" | "pants" | "shoes" | "bags";
  price: number;
  imageUrl: string;
};

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error(`Failed to load products: ${res.status}`);
  return res.json();
}
