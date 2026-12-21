import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { SiteFooter } from "./SiteFooter";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto max-w-5xl px-4 py-10">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
