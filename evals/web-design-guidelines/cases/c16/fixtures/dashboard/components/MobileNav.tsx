import Link from "next/link";

const LINKS = [
  { href: "/usage", label: "Usage" },
  { href: "/billing", label: "Billing" },
  { href: "/settings", label: "Settings" },
];

export function MobileNav() {
  return (
    <nav className="mobile-nav sm:hidden" aria-label="Primary">
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} className="flex flex-1 items-center justify-center text-sm focus-visible:ring-2">
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
