"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const primary = [
  { href: "/departments/shades", label: "Shades" },
  { href: "/departments/blinds", label: "Blinds" },
  { href: "/departments/drapery", label: "Drapery" },
  { href: "/departments/shutters", label: "Shutters" },
  { href: "/motorize", label: "Motorization" },
  { href: "/departments/film", label: "Film" },
  { href: "/departments/exterior", label: "Exterior" },
  { href: "/commercial", label: "Commercial" },
  { href: "/shop", label: "Shop All" },
];

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <>
      <div className="promo-bar">
        Free measure consult · Made-to-measure Nordic shading ·{" "}
        <Link href="/measure">Book a measure</Link>
      </div>
      <header className="site-header">
        <div className="header-top">
          <nav className="header-util" aria-label="Help">
            <Link href="/measure">Free Measure</Link>
            <Link href="/design">Design Help</Link>
            <Link href="/trade">Trade</Link>
          </nav>
          <Link href="/" className="logo">
            Skugga
            <span>Window Coverings</span>
          </Link>
          <nav className="header-util right" aria-label="Account">
            <Link href="/quote">Request a Quote</Link>
            <Link href="/support">Support</Link>
            <Link href="/cart">Cart{count ? ` (${count})` : ""}</Link>
          </nav>
        </div>
        <nav className="primary-nav" aria-label="Products">
          {primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "is-active"
                  : ""
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
