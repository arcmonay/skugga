import Link from "next/link";
import Image from "next/image";
import { formatMoney } from "@/lib/products";
import { packages } from "@/data/content";

export const metadata = { title: "Packages" };

export default function PackagesPage() {
  return (
    <section className="section">
      <p className="kicker">Bundles</p>
      <h1 className="display text-4xl mt-2">Packages</h1>
      <p className="lede mt-3 mb-10">
        Five rooms we can actually photograph: smart home, blackout, energy, luxury, and commercial privacy. Prices are the sum of the listed treatments. Freight and install are quoted.
      </p>
      <div className="grid-4">
        {packages.map((pack) => (
          <Link key={pack.slug} href={`/packages/${pack.slug}`} className="card">
            <Image src={pack.image} alt={pack.title} width={800} height={600} className="visual" />
            <div className="card-body">
              <p className="kicker">{pack.audience}</p>
              <p className="card-name mt-2">{pack.title}</p>
              <p className="card-desc">{pack.summary}</p>
              <div className="ticket">
                <strong>{pack.price >= 5000 ? "Quote on request" : formatMoney(pack.price)}</strong>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
