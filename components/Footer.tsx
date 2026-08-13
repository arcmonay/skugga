import Link from "next/link";

const columns: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Shop",
    links: [
      { href: "/departments/shades", label: "Shades" },
      { href: "/departments/blinds", label: "Blinds" },
      { href: "/departments/drapery", label: "Drapery" },
      { href: "/departments/shutters", label: "Shutters" },
      { href: "/departments/film", label: "Window film" },
      { href: "/departments/exterior", label: "Exterior" },
      { href: "/departments/motorization", label: "Motorization" },
      { href: "/shop", label: "Shop all" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/measure", label: "Free measure" },
      { href: "/design", label: "Design your space" },
      { href: "/motorize", label: "Motorize" },
      { href: "/quote", label: "Request a quote" },
      { href: "/packages", label: "Packages" },
      { href: "/compare", label: "Compare" },
    ],
  },
  {
    title: "Trade & commercial",
    links: [
      { href: "/commercial", label: "Commercial" },
      { href: "/trade", label: "Trade program" },
      { href: "/departments/installation", label: "Installation" },
      { href: "/departments/hardware", label: "Hardware" },
      { href: "/financing", label: "Payment options" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/projects", label: "Projects" },
      { href: "/guides", label: "Guides" },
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
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <p className="logo">
            Skugga
            <span>Window Coverings</span>
          </p>
          <p>
            Nordic architectural window coverings — shades, blinds, drapery,
            film, exterior louvers, and motorization for home and commercial
            openings.
          </p>
        </div>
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
      <p className="footer-legal">
        © 2025 Skugga. All rights reserved. Catalog photographs show the
        treatment or the opening it belongs to. Reviews, certifications,
        installer credentials, and financing partnerships are not invented on
        this site. Monthly figures are illustrations until a lender is connected.
      </p>
    </footer>
  );
}
