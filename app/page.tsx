import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/ProductCard";
import { packages, projects } from "@/data/content";
import { formatMoney, getCollections, getFeaturedProducts, getTrendingProducts } from "@/lib/products";

const categoryVisual: Record<string, string> = {
  blinds: "/media/catalog/fjord-venetian.jpg",
  shades: "/media/catalog/linea-roller.jpg",
  drapery: "/media/catalog/linen-drape.jpg",
  film: "/media/catalog/frost-film.jpg",
  exterior: "/media/catalog/exterior-louver.jpg",
  screens: "/media/catalog/metal-screen.jpg",
  motorization: "/media/catalog/glass-wall.jpg",
  commercial: "/media/catalog/office-glass.jpg",
  shutters: "/media/catalog/wood-shutters.jpg",
  hardware: "/media/catalog/luxury-track.jpg",
  installation: "/media/trade.jpg",
  acoustic: "/media/catalog/restaurant.jpg",
};

export default function Home() {
  const departments = getCollections();
  const trending = getTrendingProducts(4);
  const sellers = getFeaturedProducts(8);

  return (
    <>
      <section className="hero">
        <div className="hero-visual">
          <Image
            src="/media/hero.jpg"
            alt="Light-gray roller shades on black-framed glass in a Nordic living room"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
        </div>
        <div className="hero-copy">
          <p className="kicker">Skugga</p>
          <h1>Window Coverings. Shading. Privacy. Control.</h1>
          <p>
            Everything you need to transform windows, control light, enhance privacy and create more comfortable spaces.
          </p>
          <div className="cta-row">
            <Link href="/shop" className="btn btn-pine">
              Shop Window Coverings
            </Link>
            <Link href="/commercial" className="btn btn-ghost light">
              Explore Commercial Solutions
            </Link>
          </div>
        </div>
      </section>

      <div className="bays">
        {departments.map((d) => (
          <Link key={d.handle} href={`/departments/${d.handle}`} className="bay">
            <Image
              src={categoryVisual[d.handle] || "/media/catalog/linea-roller.jpg"}
              alt={d.title}
              width={800}
              height={600}
            />
            <div className="bay-copy">
              <em>Bay {d.bay}</em>
              <strong>{d.title}</strong>
              <p className="card-desc">{d.description}</p>
            </div>
          </Link>
        ))}
        <Link href="/trade" className="bay">
          <Image src="/media/catalog/office-glass.jpg" alt="Commercial glass for trade partners" width={800} height={600} />
          <div className="bay-copy">
            <em>Partners</em>
            <strong>Trade Program</strong>
            <p className="card-desc">Installers, designers, and builders — quote a floor, not a guess.</p>
          </div>
        </Link>
        <Link href="/shop?sort=featured" className="bay">
          <Image src="/media/catalog/luxury-track.jpg" alt="Best sellers" width={800} height={600} />
          <div className="bay-copy">
            <em>Showroom</em>
            <strong>Best Sellers</strong>
            <p className="card-desc">The treatments most often specified for glass that has to work every day.</p>
          </div>
        </Link>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="kicker">On the floor</p>
            <h2 className="display text-4xl">Trending Now</h2>
          </div>
          <Link href="/shop?sort=trending" className="btn btn-ghost">
            Shop trending
          </Link>
        </div>
        <ProductGrid products={trending} />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <p className="kicker">Specified often</p>
            <h2 className="display text-4xl">Best Sellers</h2>
          </div>
          <Link href="/financing" className="btn btn-ghost">
            Flexible payment options
          </Link>
        </div>
        <ProductGrid products={sellers} />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <p className="kicker">Inspiration</p>
            <h2 className="display text-4xl">Projects</h2>
          </div>
          <Link href="/design" className="btn btn-ghost">
            Design your space
          </Link>
        </div>
        <div className="grid-4">
          {projects.map((story) => (
            <Link key={story.slug} href={`/projects/${story.slug}`} className="card">
              <Image src={story.image} alt={story.title} width={800} height={600} className="visual" />
              <div className="card-body">
                <p className="kicker">{story.category}</p>
                <p className="card-name mt-2">{story.title}</p>
                <p className="card-desc">{story.dek}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <p className="kicker">Bundles</p>
            <h2 className="display text-4xl">Packages</h2>
          </div>
          <Link href="/packages" className="btn btn-ghost">
            All packages
          </Link>
        </div>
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
                  <span>Sum of listed treatments · freight extra</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <div className="trust-row">
        <div>
          <strong>Made to measure</strong>
          <p>Widths and heights on the product page. Price scales with area from the photographed base size.</p>
        </div>
        <div>
          <strong>Trade install</strong>
          <p>Partners quoted. Electrical for motors is a licensed trade you hire. No invented credentials.</p>
        </div>
        <div>
          <strong>Financing</strong>
          <p>Flexible payment options available. Rates belong to a future lender — not invented here.</p>
        </div>
        <div>
          <strong>Honest photos</strong>
          <p>Each listing uses a high-resolution photo of that treatment or opening. No stretched thumbnails.</p>
        </div>
      </div>
    </>
  );
}
