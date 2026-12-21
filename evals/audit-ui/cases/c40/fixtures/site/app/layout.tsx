import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lumen — Observability for Small Teams",
  description: "Logs, traces and alerts in one place, priced for teams of five to fifty.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://cdn.lumen-assets.example/fonts/inter.css" />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to Content
        </a>
        <header className="site-header">
          <a href="/" className="brand" translate="no">
            Lumen
          </a>
          <nav aria-label="Primary">
            <a href="/pricing">Pricing</a>
            <a href="/docs">Docs</a>
            <a href="/login">Log In</a>
          </nav>
        </header>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
