import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Fieldnotes</h1>
      <p>
        <Link href="/notes?surveyId=0d9a4f0e-1b7c-4f43-8a55-6a8d2f1c9e10">Spring wader survey</Link>
      </p>
    </main>
  );
}
