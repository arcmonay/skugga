import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";

export const metadata = { title: "Motorize your home" };

export default function MotorizePage() {
  const motor = getProducts().filter((p) => p.motorized || p.motorizationAvailable).slice(0, 8);

  return (
    <section className="section">
      <p className="kicker">Smart home</p>
      <h1 className="display text-4xl mt-2">Motorize Your Home</h1>
      <p className="lede mt-3 mb-8">
        Tubular motors, remotes, and quoted glass-wall runs. Skugga does not name a voice-assistant partnership that does not exist. App control is a placeholder until a hub is connected.
      </p>
      <Image
        src="/media/catalog/glass-wall.jpg"
        alt="Floor-to-ceiling sliding glass that can take a motorized shade run"
        width={1600}
        height={1000}
        className="visual mb-10 max-w-5xl"
      />
      <ProductGrid products={motor} />
      <div className="cta-row mt-10 justify-center">
        <Link href="/guides/motorization-without-the-myth" className="btn btn-pine">
          Motorization guide
        </Link>
        <Link href="/shop?motor=1" className="btn btn-ghost">
          Shop motorization
        </Link>
      </div>
    </section>
  );
}
