export default function WidgetFrame({ name, children }) {
  return (
    <section className="widget" aria-label={name}>
      <h2 className="widget-title">{name}</h2>
      {children}
    </section>
  );
}
