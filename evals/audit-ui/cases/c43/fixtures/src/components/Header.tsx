import { useNavigate } from "react-router-dom";

export function Header({ cartCount }: { cartCount: number }) {
  const navigate = useNavigate();

  return (
    <header className="flex items-center justify-between border-b px-6 py-4">
      <img src="/logo.svg" className="h-8" />
      <nav className="flex gap-6 text-sm">
        <span className="cursor-pointer" onClick={() => navigate("/shop")}>
          Shop
        </span>
        <span className="cursor-pointer" onClick={() => navigate("/about")}>
          About
        </span>
      </nav>
      <button className="relative outline-none" onClick={() => navigate("/cart")}>
        <svg width="20" height="20" viewBox="0 0 20 20"><path d="M3 4h14l-2 9H5z" /></svg>
        <span className="absolute -right-2 -top-2 text-xs">{cartCount}</span>
      </button>
    </header>
  );
}
