import WorkGrid from "@/components/WorkGrid";
import { allWorks } from "@/lib/works";

export default function Home() {
  return (
    <main>
      <h1>Kiln &amp; Co.</h1>
      <p>Hand-thrown stoneware, fired in small batches.</p>
      <WorkGrid works={allWorks()} />
    </main>
  );
}
