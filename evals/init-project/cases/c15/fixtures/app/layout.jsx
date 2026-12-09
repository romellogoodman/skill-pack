import "@/styles/globals.scss";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "Kiln & Co.", template: "%s · Kiln & Co." },
  description: "Hand-thrown stoneware and commissions from a two-person studio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
