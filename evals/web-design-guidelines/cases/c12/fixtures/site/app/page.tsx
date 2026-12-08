import { Hero } from "../components/Hero";
import { Testimonials } from "../components/Testimonials";

const TESTIMONIALS = [
  {
    id: "okafor",
    quote: "We replaced three dashboards with one and our on-call pages dropped by half.",
    author: "Ada Okafor",
    role: "Staff Engineer, Pinewood",
  },
  {
    id: "lindqvist",
    quote: "Setup took an afternoon. The alert routing alone paid for the year.",
    author: "Jonas Lindqvist",
    role: "CTO, Fjordline",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="stats" aria-label="Lumen in Numbers">
        <div>
          <strong>five hundred</strong>
          teams ship with Lumen
        </div>
        <div>
          <strong>99.99%</strong>
          ingest uptime
        </div>
        <div>
          <strong>12</strong>
          regions
        </div>
      </section>

      <Testimonials items={TESTIMONIALS} />
    </>
  );
}
