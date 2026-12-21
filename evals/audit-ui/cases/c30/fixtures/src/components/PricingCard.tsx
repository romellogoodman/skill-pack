type PricingCardProps = {
  plan: string;
  priceCents: number;
  currency: string;
  locale: string;
  features: string[];
  href: string;
};

export function PricingCard({ plan, priceCents, currency, locale, features, href }: PricingCardProps) {
  const price = new Intl.NumberFormat(locale, { style: "currency", currency }).format(priceCents / 100);

  return (
    <section className="rounded-lg border p-6">
      <h2 className="text-balance break-words text-xl font-semibold">{plan}</h2>
      <p className="mt-2 text-3xl font-bold tabular-nums">{price}</p>
      {features.length > 0 && (
        <ul className="mt-4 space-y-2 text-sm">
          {features.map((feature) => (
            <li key={feature} className="break-words">
              {feature}
            </li>
          ))}
        </ul>
      )}
      <a
        href={href}
        className="mt-6 inline-block rounded bg-black px-4 py-2 text-white hover:bg-gray-800 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      >
        Choose {plan}
      </a>
    </section>
  );
}
