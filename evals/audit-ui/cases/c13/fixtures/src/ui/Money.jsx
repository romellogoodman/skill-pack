const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

export default function Money({ pence }) {
  return <span className="tabular-nums">{gbp.format(pence / 100)}</span>;
}
