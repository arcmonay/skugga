"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const shop = [
  { href: "/departments/blinds", label: "Blinds" },
  { href: "/departments/shades", label: "Shades" },
  { href: "/departments/drapery", label: "Drapery" },
  { href: "/departments/shutters", label: "Shutters" },
  { href: "/departments/hardware", label: "Hardware" },
  { href: "/departments/film", label: "Window Film" },
  { href: "/departments/exterior", label: "Exterior Shading" },
  { href: "/departments/screens", label: "Screens" },
  { href: "/departments/motorization", label: "Motorization" },
  { href: "/departments/installation", label: "Installation Equipment" },
  { href: "/shop?sort=featured", label: "Best Sellers" },
];

const commercial = [
  { href: "/commercial", label: "Commercial & Trade" },
  { href: "/departments/commercial", label: "Office & Hotel Spec" },
  { href: "/packages/commercial-privacy-package", label: "Commercial Privacy Package" },
  { href: "/quote", label: "Request a Trade Quote" },
  { href: "/trade", label: "Become a Trade Partner" },
];

const trade = [
  { href: "/trade", label: "Trade & Installer Program" },
  { href: "/quote", label: "Request a Trade Quote" },
  { href: "/financing", label: "Payment options" },
  { href: "/support", label: "Specialist desk" },
];

const resources = [
  { href: "/measure", label: "Measure Your Windows" },
  { href: "/design", label: "Design Your Space" },
  { href: "/motorize", label: "Motorize Your Home" },
  { href: "/projects", label: "Projects" },
  { href: "/guides", label: "Guides" },
  { href: "/compare", label: "Compare" },
  { href: "/faq", label: "FAQ" },
];

function Menu({
  label,
  items,
}: {
  label: string;
  items: { href: string; label: string }[];
}) {
  return (
    <details>
      <summary>{label}</summary>
      <div className="mega-panel">
        {items.map((item) => (
          <Link key={item.label} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
    </details>
  );
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();

  return (
    <header className="mast">
      <div className="mast-top">
        <nav className="mast-side">
          <Link href="/trade">Trade</Link>
          <Link href="/commercial">Commercial</Link>
          <Link href="/measure">Measure</Link>
        </nav>
        <Link href="/" className="wordmark">
          <strong>Skugga</strong>
          <span>Architectural shading</span>
        </Link>
        <nav className="mast-side right">
          <Link href="/shop">Shop</Link>
          <Link href="/support">Specialist</Link>
          <Link href="/cart">Cart{count ? ` ${count}` : ""}</Link>
        </nav>
      </div>
      <nav className="mega" aria-label="Store">
        <Menu label="Shop" items={shop} />
        <Menu label="Commercial" items={commercial} />
        <Menu label="Trade" items={trade} />
        <Menu label="Resources" items={resources} />
        <Link href="/shop" className={pathname.startsWith("/shop") ? "is-active" : ""}>
          Shop Window Coverings
        </Link>
      </nav>
    </header>
  );
}
