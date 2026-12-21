import type { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Larder', template: '%s · Larder' },
  description: 'Food from growers within thirty miles, sold by the co-op that knows them.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Larder</Link> <Link href="/products">Shop</Link> <Link href="/about">About</Link>
        </nav>
        {children}
        <Footer />
      </body>
    </html>
  );
}
