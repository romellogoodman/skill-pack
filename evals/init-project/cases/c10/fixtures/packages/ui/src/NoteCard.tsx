import type { ReactNode } from "react";

export function NoteCard(props: { site: string; writtenAt: string; children: ReactNode }) {
  return (
    <article>
      <header>
        <strong>{props.site}</strong>{" "}
        <time dateTime={props.writtenAt}>{new Date(props.writtenAt).toLocaleDateString()}</time>
      </header>
      <p>{props.children}</p>
    </article>
  );
}
