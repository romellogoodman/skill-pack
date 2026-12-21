import type { ReactNode } from 'react';

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="fn-card">
      <h3 className="fn-card-title">{title}</h3>
      {children}
    </section>
  );
}
