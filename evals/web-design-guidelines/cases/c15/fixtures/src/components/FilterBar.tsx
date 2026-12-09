import type { Product } from "../lib/products";

export type Filters = {
  category: Product["category"] | null;
  maxPrice: string;
  sort: "featured" | "price-asc" | "price-desc";
};

const CATEGORIES: Product["category"][] = ["shirts", "pants", "shoes", "bags"];

type Props = {
  filters: Filters;
  onChange: (next: Filters) => void;
};

export function FilterBar({ filters, onChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {CATEGORIES.map((c) => (
        <div
          key={c}
          onClick={() => onChange({ ...filters, category: filters.category === c ? null : c })}
          className={`cursor-pointer rounded-full border px-3 py-1 text-sm capitalize ${
            filters.category === c ? "bg-black text-white" : ""
          }`}
        >
          {c}
        </div>
      ))}

      <input
        value={filters.maxPrice}
        onChange={(e) => onChange({ ...filters, maxPrice: e.target.value })}
        placeholder="Max price"
        className="w-28 rounded border px-2 py-1 text-sm"
      />

      <select
        value={filters.sort}
        onChange={(e) => onChange({ ...filters, sort: e.target.value as Filters["sort"] })}
        className="rounded border px-2 py-1 text-sm"
      >
        <option value="featured">Featured</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}
