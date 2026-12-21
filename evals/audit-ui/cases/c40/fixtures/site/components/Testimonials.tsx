type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
};

export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;

  return (
    <section className="testimonials" aria-labelledby="testimonials-heading">
      <h2 id="testimonials-heading">What Teams Say</h2>
      {items.map((item) => (
        <figure key={item.id}>
          <blockquote>“{item.quote}”</blockquote>
          <figcaption>
            {item.author}, {item.role}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
