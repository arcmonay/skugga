"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const primary = [
  { href: "/shop", label: "Shop" },
  { href: "/motorize", label: "Motorize" },
  { href: "/commercial", label: "Commercial" },
  { href: "/trade", label: "Trade" },
  { href: "/measure", label: "Measure" },
  { href: "/design", label: "Design" },
];

const index = [
  { href: "/departments/blinds", label: "Blinds" },
  { href: "/departments/shades", label: "Shades" },
  { href: "/departments/drapery", label: "Drapery" },
  { href: "/departments/shutters", label: "Shutters" },
  { href: "/departments/hardware", label: "Hardware" },
  { href: "/departments/film", label: "Film" },
  { href: "/departments/exterior", label: "Exterior" },
  { href: "/departments/screens", label: "Screens" },
  { href: "/departments/motorization", label: "Motorization" },
  { href: "/departments/commercial", label: "Commercial" },
  { href: "/departments/installation", label: "Installation" },
  { href: "/departments/acoustic", label: "Acoustic" },
];

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <header className="mast">
      <div className="mast-bar">
        <Link href="/" className="wordmark">
          <strong>Skugga</strong>
          <span>ljus · skugga · rum</span>
        </Link>
        <nav className="mast-links" aria-label="Primary">
          {primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname.startsWith(item.href) ? "is-active" : ""}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/cart" className={pathname.startsWith("/cart") ? "is-active" : ""}>
            Cart{count ? ` (${count})` : ""}
          </Link>
        </nav>
      </div>
      <nav className="index-strip" aria-label="Collections">
        {index.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={pathname === item.href ? "is-active" : ""}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
