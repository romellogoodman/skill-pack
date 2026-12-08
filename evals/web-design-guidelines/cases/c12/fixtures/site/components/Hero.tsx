"use client";

import { useRouter } from "next/navigation";

export function Hero() {
  const router = useRouter();

  return (
    <section className="hero">
      <video className="hero-bg" src="/media/aurora-loop.mp4" autoPlay loop />
      <h1>See Every Request, From Edge to Database</h1>
      <p>Logs, traces and alerts in one place.</p>
      <button type="button" className="cta" onClick={() => router.push("/signup")}>
        Start Free Trial
      </button>
      <img src="/media/dashboard-tour.gif" alt="Animated tour of the Lumen dashboard: filtering traces, then opening an alert" />
    </section>
  );
}
