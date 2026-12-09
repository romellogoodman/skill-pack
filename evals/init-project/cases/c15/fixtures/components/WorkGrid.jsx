import Link from "next/link";
import styles from "./WorkGrid.module.scss";

export default function WorkGrid({ works }) {
  return (
    <ul className={styles.grid}>
      {works.map((w) => (
        <li key={w.slug} className={styles.card}>
          <Link href={`/work/${w.slug}`}>
            <span className={styles.cardTitle}>{w.title}</span>
            <span className={styles.cardMeta}>{w.glaze}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
