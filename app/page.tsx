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

const journey = [
  { n: "01", href: "/departments/blinds", title: "Blinds", dek: "Slat light, precise tilt" },
  { n: "02", href: "/departments/shades", title: "Shades", dek: "Cloth on a quiet tube" },
  { n: "03", href: "/departments/drapery", title: "Drapery", dek: "Soft edge for night" },
  { n: "04", href: "/motorize", title: "Motorization", dek: "Tube, remote, circuit" },
  { n: "05", href: "/commercial", title: "Commercial", dek: "Floors, not guesses" },
  { n: "06", href: "/trade", title: "Trade", dek: "Installers & designers" },
  { n: "07", href: "/departments/installation", title: "Installation", dek: "Tools for the opening" },
];

export default function Home() {
  const departments = getCollections().slice(0, 6);
  const trending = getTrendingProducts(4);
  const sellers = getFeaturedProducts(6);

  return (
    <>
      <section className="light-study" aria-label="Light study">
        <div className="light-study-plate">
          <Image
            src="/media/hero-study.jpg"
            alt="Sunlight and window-frame shadows across a Nordic living room — architectural light study"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
        </div>
        <div className="light-study-word">
          <strong>Skugga</strong>
          <span>Ljus · Skugga · Rum</span>
        </div>
        <div className="study-meta">
          <p>Plate 00 · Architectural shading monograph</p>
          <p>
            <Link href="/shop">Enter the catalog</Link>
            {" · "}
            <Link href="/measure">Measure first</Link>
          </p>
        </div>
      </section>

      <nav className="journey" aria-label="Specification path">
        {journey.map((step) => (
          <Link key={step.n} href={step.href}>
            <em>{step.n}</em>
            <strong>{step.title}</strong>
            <span>{step.dek}</span>
          </Link>
        ))}
      </nav>

      <section className="chapter" id="ljus">
        <div className="chapter-head">
          <span className="plate-no">Plate 01</span>
          <div>
            <h2>Ljus — treatments for the opening</h2>
            <p>
              Blinds, shades, drapery, film, and exterior fin — each photographed
              in glass, not against a white seamless.
            </p>
          </div>
          <Link href="/shop" className="chapter-link">
            Full catalog
          </Link>
        </div>
        <div className="light-strips">
          {departments.map((d, i) => (
            <Link key={d.handle} href={`/departments/${d.handle}`} className="light-strip">
              <Image
                src={categoryVisual[d.handle] || "/media/catalog/linea-roller.jpg"}
                alt={d.title}
                width={900}
                height={700}
              />
              <div className="light-strip-copy">
                <em>0{i + 1}</em>
                <strong>{d.title}</strong>
                <p>{d.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="chapter" style={{ paddingTop: 0 }}>
        <div className="chapter-head">
          <span className="plate-no">Plate 02</span>
          <div>
            <h2>Studies in cloth and slat</h2>
            <p>Trending specifications — the openings that get asked about first.</p>
          </div>
          <Link href="/shop?sort=trending" className="chapter-link">
            Shop trending
          </Link>
        </div>
        <ProductGrid products={trending} />
      </section>

      <div className="spread" id="skugga">
        <Link href="/about" className="spread-pane">
          <Image src="/media/chapter-ljus.jpg" alt="Layered sheer and drape in soft daylight" fill sizes="50vw" />
          <div className="spread-copy">
            <p className="kicker" style={{ color: "var(--oak-soft)" }}>
              Chapter · Skugga
            </p>
            <h3>Shade as architecture</h3>
            <p>
              Swedish for shade. A house that treats light control as a building
              detail — measured, cut, and hung for the glass it serves.
            </p>
          </div>
        </Link>
        <Link href="/projects" className="spread-pane">
          <Image src="/media/hero.jpg" alt="Nordic living room with roller shades on black-framed glass" fill sizes="50vw" />
          <div className="spread-copy">
            <p className="kicker" style={{ color: "var(--oak-soft)" }}>
              Projects
            </p>
            <h3>Rooms, not slogans</h3>
            <p>
              Editorial studies of openings we merchandise. No invented clients —
              only the glass and the treatment in place.
            </p>
          </div>
        </Link>
      </div>

      <section className="chapter">
        <div className="chapter-head">
          <span className="plate-no">Plate 03</span>
          <div>
            <h2>Often specified</h2>
            <p>Best sellers from the showroom floor — cloth, slat, and track.</p>
          </div>
          <Link href="/shop?sort=featured" className="chapter-link">
            Best sellers
          </Link>
        </div>
        <ProductGrid products={sellers} dense />
      </section>

      <section className="chapter" id="rum" style={{ paddingTop: 0 }}>
        <div className="chapter-head">
          <span className="plate-no">Plate 04</span>
          <div>
            <h2>Rum — floors, suites, and trade</h2>
            <p>
              Commercial glass, motorized runs, packages, and partner desks.
              Quote a floor when the opening is long.
            </p>
          </div>
          <Link href="/commercial" className="chapter-link">
            Commercial
          </Link>
        </div>
        <div className="light-strips">
          {projects.slice(0, 3).map((story, i) => (
            <Link key={story.slug} href={`/projects/${story.slug}`} className="light-strip">
              <Image src={story.image} alt={story.title} width={900} height={700} />
              <div className="light-strip-copy">
                <em>{story.category}</em>
                <strong>{story.title}</strong>
                <p>{story.dek}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="chapter" style={{ paddingTop: 0 }}>
        <div className="chapter-head">
          <span className="plate-no">Plate 05</span>
          <div>
            <h2>Packages</h2>
            <p>Bundled openings — living, sleep, energy, and commercial privacy.</p>
          </div>
          <Link href="/packages" className="chapter-link">
            All packages
          </Link>
        </div>
        <div className="grid-4">
          {packages.slice(0, 3).map((pack, i) => (
            <Link key={pack.slug} href={`/packages/${pack.slug}`} className="card">
              <Image src={pack.image} alt={pack.title} width={800} height={1000} className="visual" />
              <div className="card-body">
                <p className="kicker">
                  {String(i + 1).padStart(2, "0")} · {pack.audience}
                </p>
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
          <strong>Light, then privacy</strong>
          <p>Every listing names light control and privacy so the opening is specified before the cart.</p>
        </div>
        <div>
          <strong>Trade install</strong>
          <p>Partners quoted. Electrical for motors is a licensed trade you hire. No invented credentials.</p>
        </div>
        <div>
          <strong>Honest plates</strong>
          <p>Each listing uses a high-resolution photo of that treatment or opening. No stretched thumbnails.</p>
        </div>
      </div>
    </>
  );
}
