import { NoteSchema, type Note } from "@fieldnotes/shared";
import { z } from "zod";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function fetchNotes(surveyId: string): Promise<Note[]> {
  const res = await fetch(`${API_URL}/notes?surveyId=${encodeURIComponent(surveyId)}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`notes request failed: ${res.status}`);
  return z.array(NoteSchema).parse(await res.json());
}
