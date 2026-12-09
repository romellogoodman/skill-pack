import { notFound } from "next/navigation";
import { allWorks, workBySlug } from "@/lib/works";
import styles from "./page.module.scss";

export function generateStaticParams() {
  return allWorks().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = workBySlug(slug);
  return work ? { title: work.title } : {};
}

export default async function WorkPage({ params }) {
  const { slug } = await params;
  const work = workBySlug(slug);
  if (!work) notFound();
  return (
    <article className={styles.piece}>
      <h1>{work.title}</h1>
      <p className={styles.meta}>{work.clay} · {work.glaze} · {work.year}</p>
      <p>{work.note}</p>
    </article>
  );
}
