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

const featuredCats = [
  "shades",
  "blinds",
  "drapery",
  "shutters",
  "motorization",
  "film",
  "exterior",
  "commercial",
];

export default function Home() {
  const collections = getCollections();
  const byHandle = Object.fromEntries(collections.map((c) => [c.handle, c]));
  const trending = getTrendingProducts(4);
  const sellers = getFeaturedProducts(8);

  return (
    <>
      <section className="hero">
        <div className="hero-media">
          <Image
            src="/media/hero.jpg"
            alt="Custom roller shades on black-framed glass in a Nordic living room"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
        </div>
        <div className="hero-content">
          <p className="eyebrow">Custom window treatments</p>
          <h1>Shades, blinds & drapery made for your openings</h1>
          <p>
            Nordic architectural shading — light control, privacy, and motorization
            specified for the glass in your home or commercial floor.
          </p>
          <div className="hero-actions">
            <Link href="/shop" className="btn btn-outline">
              Shop window coverings
            </Link>
            <Link href="/measure" className="btn btn-ghost light">
              Schedule a measure
            </Link>
          </div>
        </div>
      </section>

      <div className="cat-grid">
        {featuredCats.map((handle) => {
          const d = byHandle[handle];
          if (!d) return null;
          return (
            <Link key={handle} href={`/departments/${handle}`} className="cat-tile">
              <Image
                src={categoryVisual[handle] || "/media/catalog/linea-roller.jpg"}
                alt={d.title}
                width={800}
                height={1000}
              />
              <div className="cat-tile-label">
                <strong>{d.title}</strong>
                <span>Shop collection</span>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="service-row">
        <Link href="/measure">
          <strong>Free measure</strong>
          <p>Write down the opening before cloth is cut — or request a measuring visit.</p>
        </Link>
        <Link href="/design">
          <strong>Design help</strong>
          <p>Match light control and privacy to the room — from sheer to blackout.</p>
        </Link>
        <Link href="/motorize">
          <strong>Motorization</strong>
          <p>Tube motors, remotes, and glass-wall runs — electrical hired separately.</p>
        </Link>
        <Link href="/quote">
          <strong>Request a quote</strong>
          <p>Long openings, commercial floors, and trade projects start here.</p>
        </Link>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Bestsellers</h2>
          <p>Treatments specified often for Nordic glass and everyday privacy.</p>
          <Link href="/shop?sort=featured" className="more">
            Shop bestsellers
          </Link>
        </div>
        <ProductGrid products={sellers} />
      </section>

      <div className="split">
        <Link href="/projects" className="split-pane">
          <Image
            src="/media/catalog/window-wall.jpg"
            alt="Sunlit living room with a full window wall"
            fill
            sizes="50vw"
          />
          <div className="split-copy">
            <h3>Project inspiration</h3>
            <p>Rooms photographed with treatments in place — not lifestyle collage.</p>
            <span className="btn btn-ghost light">View projects</span>
          </div>
        </Link>
        <Link href="/packages" className="split-pane">
          <Image
            src="/media/catalog/layered-sheer.jpg"
            alt="Layered sheer and drapery in soft daylight"
            fill
            sizes="50vw"
          />
          <div className="split-copy">
            <h3>Packages</h3>
            <p>Bundled openings for living, sleep, energy, and commercial privacy.</p>
            <span className="btn btn-ghost light">Explore packages</span>
          </div>
        </Link>
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Trending now</h2>
          <p>What homeowners and trade partners are specifying this season.</p>
          <Link href="/shop?sort=trending" className="more">
            Shop trending
          </Link>
        </div>
        <ProductGrid products={trending} />
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2>Featured packages</h2>
          <p>Grouped treatments with transparent sums — freight quoted separately.</p>
        </div>
        <div className="grid-4">
          {packages.slice(0, 4).map((pack) => (
            <Link key={pack.slug} href={`/packages/${pack.slug}`} className="card">
              <Image src={pack.image} alt={pack.title} width={800} height={800} className="visual" />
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

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2>From the studio</h2>
          <p>{projects[0]?.dek}</p>
          <Link href="/projects" className="more">
            All projects
          </Link>
        </div>
      </section>

      <div className="trust-row">
        <div>
          <strong>Made to measure</strong>
          <p>Widths and heights on the product page. Price scales with area from the base size.</p>
        </div>
        <div>
          <strong>Honest photos</strong>
          <p>Each listing uses a photo of that treatment or opening — not a factory thumbnail.</p>
        </div>
        <div>
          <strong>Trade & install</strong>
          <p>Partners quoted. Electrical for motors is a licensed trade you hire.</p>
        </div>
        <div>
          <strong>Payment options</strong>
          <p>Flexible plans illustrated until a lender is connected — no invented rates.</p>
        </div>
      </div>
    </>
  );
}
