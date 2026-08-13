import Link from "next/link";

export function Footer() {
  return (
    <footer className="house-foot">
      <div>
        <strong>Skugga</strong>
        Window coverings, shading, privacy, and control. A Nordic house for homeowners, installers, designers, and commercial floors. Direct-to-consumer and trade.
      </div>
      <div>
        <strong>Shop</strong>
        <Link href="/departments/blinds">Blinds</Link>
        <Link href="/departments/shades">Shades</Link>
        <Link href="/departments/drapery">Drapery</Link>
        <Link href="/departments/film">Window film</Link>
        <Link href="/departments/exterior">Exterior</Link>
        <Link href="/departments/motorization">Motorization</Link>
        <Link href="/departments/installation">Installation equipment</Link>
      </div>
      <div>
        <strong>Rooms</strong>
        <Link href="/packages">Packages</Link>
        <Link href="/commercial">Commercial</Link>
        <Link href="/trade">Trade program</Link>
        <Link href="/quote">Request a quote</Link>
        <Link href="/compare">Compare</Link>
      </div>
      <div>
        <strong>House</strong>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/support">Support</Link>
        <Link href="/warranty">Warranty</Link>
        <Link href="/shipping">Shipping</Link>
        <Link href="/returns">Returns</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </div>
      <p className="legal">
        © 2025 Skugga. All rights reserved. Listings use catalog photos of the opening or the treatment shown. Reviews, certifications, installer credentials, and financing partnerships are not invented on this site. Monthly figures are illustrations until a lender is connected.
      </p>
    </footer>
  );
}
