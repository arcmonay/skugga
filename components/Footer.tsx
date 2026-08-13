import Link from "next/link";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Ljus",
    links: [
      { href: "/departments/blinds", label: "Blinds" },
      { href: "/departments/shades", label: "Shades" },
      { href: "/departments/drapery", label: "Drapery" },
      { href: "/departments/shutters", label: "Shutters" },
      { href: "/departments/film", label: "Window film" },
      { href: "/departments/exterior", label: "Exterior" },
      { href: "/shop", label: "Full catalog" },
    ],
  },
  {
    title: "Skugga",
    links: [
      { href: "/about", label: "About" },
      { href: "/projects", label: "Projects" },
      { href: "/design", label: "Design your space" },
      { href: "/guides", label: "Guides" },
      { href: "/measure", label: "Measure" },
      { href: "/compare", label: "Compare" },
    ],
  },
  {
    title: "Rum",
    links: [
      { href: "/commercial", label: "Commercial" },
      { href: "/trade", label: "Trade program" },
      { href: "/motorize", label: "Motorization" },
      { href: "/packages", label: "Packages" },
      { href: "/departments/installation", label: "Installation" },
      { href: "/quote", label: "Request a quote" },
    ],
  },
  {
    title: "Desk",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/support", label: "Support" },
      { href: "/warranty", label: "Warranty" },
      { href: "/shipping", label: "Shipping" },
      { href: "/returns", label: "Returns" },
      { href: "/faq", label: "FAQ" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="colophon">
      <div className="colo-head">
        <div>
          <p className="colo-word">Skugga</p>
          <p className="colo-dek">
            A Nordic light-study for architectural window coverings — blinds,
            shades, drapery, film, exterior louvers, motorization, and commercial
            runs. Specified for the opening, not styled as lifestyle collage.
          </p>
        </div>
        <p className="colo-plate">
          Plate folio
          <br />
          © 2025
        </p>
      </div>
      <div className="colo-grid">
        {columns.map((col) => (
          <div key={col.title}>
            <h3>{col.title}</h3>
            <nav aria-label={col.title}>
              {col.links.map((link) => (
                <Link key={link.href + link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>
      <p className="colo-legal">
        © 2025 Skugga. All rights reserved. Catalog photographs show the treatment
        or the opening it belongs to. Reviews, certifications, installer
        credentials, and financing partnerships are not invented on this site.
        Monthly figures are illustrations until a lender is connected.
      </p>
    </footer>
  );
}
