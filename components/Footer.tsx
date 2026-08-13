import Link from "next/link";

const rows: { label: string; links: { href: string; label: string }[] }[] = [
  {
    label: "Shop",
    links: [
      { href: "/departments/blinds", label: "Blinds" },
      { href: "/departments/shades", label: "Shades" },
      { href: "/departments/drapery", label: "Drapery" },
      { href: "/departments/shutters", label: "Shutters" },
      { href: "/departments/hardware", label: "Hardware" },
      { href: "/departments/film", label: "Window film" },
      { href: "/departments/exterior", label: "Exterior" },
      { href: "/departments/screens", label: "Screens" },
      { href: "/departments/motorization", label: "Motorization" },
      { href: "/departments/installation", label: "Installation equipment" },
      { href: "/departments/acoustic", label: "Acoustic" },
      { href: "/packages", label: "Packages" },
    ],
  },
  {
    label: "Studio",
    links: [
      { href: "/measure", label: "Measure" },
      { href: "/design", label: "Design your space" },
      { href: "/motorize", label: "Motorize" },
      { href: "/projects", label: "Projects" },
      { href: "/guides", label: "Guides" },
      { href: "/compare", label: "Compare" },
    ],
  },
  {
    label: "Trade",
    links: [
      { href: "/commercial", label: "Commercial" },
      { href: "/trade", label: "Trade program" },
      { href: "/quote", label: "Request a quote" },
      { href: "/financing", label: "Payment options" },
    ],
  },
  {
    label: "House",
    links: [
      { href: "/about", label: "About" },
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
    <footer className="foot">
      <div className="foot-mark">
        <p className="foot-word">Skugga</p>
        <p className="foot-dek">
          Window coverings, shading, privacy, and control. A Nordic house for
          homeowners, installers, designers, and commercial floors.
          Direct-to-consumer and trade.
        </p>
      </div>
      <div className="foot-rows">
        {rows.map((row) => (
          <div key={row.label} className="foot-row">
            <span>{row.label}</span>
            <nav aria-label={row.label}>
              {row.links.map((link) => (
                <Link key={link.href + link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>
      <p className="foot-legal">
        © 2025 Skugga. All rights reserved. Listings use catalog photos of the
        opening or the treatment shown. Reviews, certifications, installer
        credentials, and financing partnerships are not invented on this site.
        Monthly figures are illustrations until a lender is connected.
      </p>
    </footer>
  );
}
