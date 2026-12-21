import { useEffect, useState } from "react";
import { FilterBar, type Filters } from "../components/FilterBar";
import { Header } from "../components/Header";
import { ProductCard } from "../components/ProductCard";
import { fetchProducts, type Product } from "../lib/products";

export function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Product[]>([]);
  const [filters, setFilters] = useState<Filters>({ category: null, maxPrice: "", sort: "featured" });

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const max = Number(filters.maxPrice) || Infinity;
  const visible = products
    .filter((p) => (filters.category ? p.category === filters.category : true))
    .filter((p) => p.price <= max)
    .sort((a, b) =>
      filters.sort === "price-asc" ? a.price - b.price : filters.sort === "price-desc" ? b.price - a.price : 0,
    );

  return (
    <>
      <Header cartCount={cart.length} />
      <main className="mx-auto max-w-6xl p-6">
        <h1 className="text-2xl font-semibold">Shop</h1>
        <div className="mt-4">
          <FilterBar filters={filters} onChange={setFilters} />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onQuickAdd={(item) => setCart([...cart, item])} />
          ))}
        </div>
      </main>
    </>
  );
}
