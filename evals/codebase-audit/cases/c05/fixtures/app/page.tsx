import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main>
      <div className="hero">
        <Image
          src="https://images.larder.example/market-table.jpg"
          alt="Sacks of flour and jars of honey on the co-op's market table"
          fill
          priority
          sizes="(max-width: 960px) 100vw, 960px"
          style={{ objectFit: 'cover' }}
        />
      </div>
      <h1>Food from growers within thirty miles</h1>
      <p>Order by Wednesday night, collect on Saturday morning.</p>
      <Link href="/products">Browse the shop</Link>
    </main>
  );
}
