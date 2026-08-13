"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const chapters = [
  { href: "/#ljus", label: "Ljus", match: ["/", "/shop", "/departments", "/measure"] },
  { href: "/#skugga", label: "Skugga", match: ["/about", "/projects", "/design", "/guides"] },
  { href: "/#rum", label: "Rum", match: ["/commercial", "/trade", "/motorize", "/packages"] },
];

const track = [
  { href: "/departments/blinds", label: "Blinds" },
  { href: "/departments/shades", label: "Shades" },
  { href: "/departments/drapery", label: "Drapery" },
  { href: "/departments/shutters", label: "Shutters" },
  { href: "/departments/film", label: "Film" },
  { href: "/departments/exterior", label: "Exterior" },
  { href: "/departments/screens", label: "Screens" },
  { href: "/departments/motorization", label: "Motorization" },
  { href: "/departments/commercial", label: "Commercial" },
  { href: "/departments/hardware", label: "Hardware" },
  { href: "/departments/installation", label: "Installation" },
  { href: "/departments/acoustic", label: "Acoustic" },
  { href: "/trade", label: "Trade" },
];

function chapterActive(pathname: string, match: string[]) {
  if (pathname === "/" && match.includes("/")) return true;
  return match.some((m) => m !== "/" && pathname.startsWith(m));
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const isHome = pathname === "/";

  return (
    <>
      <aside className="chapter-spine" aria-label="Chapters">
        <Link href="/" className="spine-mark" aria-label="Skugga home">
          Skugga
        </Link>
        <nav className="spine-chapters" aria-label="Monograph chapters">
          {chapters.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className={chapterActive(pathname, c.match) ? "is-active" : ""}
            >
              {c.label}
            </Link>
          ))}
        </nav>
        <span className="spine-folio">Vol. 01</span>
      </aside>

      <header className="track-header">
        <div className="track-bar">
          <Link href="/" className="sigil" aria-label="Skugga">
            {!isHome ? <strong>Skugga</strong> : <strong aria-hidden="true">&nbsp;</strong>}
            <em>Architectural shading</em>
          </Link>
          <div />
          <nav className="track-tools" aria-label="Studio tools">
            <Link href="/measure">Measure</Link>
            <Link href="/motorize">Motorize</Link>
            <Link href="/quote">Quote</Link>
            <Link href="/cart">Cart{count ? ` · ${count}` : ""}</Link>
          </nav>
        </div>
        <nav className="curtain-track" aria-label="Treatments">
          <span className="curtain-rail" aria-hidden="true" />
          {track.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname === item.href || pathname.startsWith(item.href + "/") ? "is-active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
