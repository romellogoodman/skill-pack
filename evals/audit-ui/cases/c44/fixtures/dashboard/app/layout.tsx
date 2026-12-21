import type { Metadata, Viewport } from "next";
import { MobileNav } from "../components/MobileNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Usage · Relay",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0f1115",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body>
        {children}
        <MobileNav />
      </body>
    </html>
  );
}
