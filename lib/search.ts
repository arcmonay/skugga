import type { Product } from "@/lib/types";
import { getProducts } from "@/lib/products";

function parseBudget(q: string): number | null {
  const under = q.match(/(?:under|below|less than|<)\s*\$?\s*([\d,]+)/i);
  if (under) return Number(under[1].replace(/,/g, ""));
  return null;
}

export function searchProducts(query: string, pool?: Product[]): Product[] {
  const source = pool ?? getProducts();
  const q = query.trim().toLowerCase();
  if (!q) return source;

  const budget = parseBudget(q);
  let results = source;
  if (budget) results = results.filter((p) => p.price <= budget);

  const terms = q
    .replace(/(?:under|below|less than|<)\s*\$?\s*[\d,]+/gi, "")
    .replace(/\$\s*[\d,]+/g, "")
    .replace(/\b(for|a|the|and|window|covering|product)\b/gi, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);

  if (!terms.length) return results;

  return results.filter((p) => {
    const hay = [
      p.title,
      p.description,
      p.collection,
      p.productType,
      p.material,
      p.color,
      p.lightControl,
      p.mountType,
      p.highlight,
      ...p.audiences,
      ...p.tags,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
}

export function filterProducts(
  products: Product[],
  opts: {
    collection?: string;
    useCase?: string;
    inStock?: boolean;
    maxPrice?: number;
    minPrice?: number;
    q?: string;
    material?: string;
    color?: string;
    light?: string;
    motor?: string;
    motorized?: boolean;
    indoor?: string;
    mount?: string;
    made?: string;
    madeToMeasure?: boolean;
    blackout?: boolean;
    privacy?: string;
  },
): Product[] {
  let list = products;
  if (opts.collection && opts.collection !== "all") {
    list = list.filter((p) => p.collection === opts.collection);
  }
  if (opts.useCase && opts.useCase !== "all") {
    list = list.filter((p) => p.useCase === opts.useCase || p.useCase === "both");
  }
  if (opts.inStock) list = list.filter((p) => p.inStock);
  if (opts.maxPrice != null) list = list.filter((p) => p.price <= opts.maxPrice!);
  if (opts.minPrice != null) list = list.filter((p) => p.price >= opts.minPrice!);
  if (opts.material && opts.material !== "all") {
    list = list.filter((p) => p.material.toLowerCase() === opts.material!.toLowerCase());
  }
  if (opts.color && opts.color !== "all") {
    list = list.filter((p) => p.color.toLowerCase().includes(opts.color!.toLowerCase()));
  }
  if (opts.light && opts.light !== "all") {
    list = list.filter((p) => p.lightControl === opts.light);
  }
  if (opts.motor === "1" || opts.motorized) {
    list = list.filter((p) => p.motorized || p.motorizationAvailable);
  }
  if (opts.indoor && opts.indoor !== "all") {
    list = list.filter((p) => p.indoorOutdoor === opts.indoor || p.indoorOutdoor === "both");
  }
  if (opts.mount && opts.mount !== "all") {
    list = list.filter((p) => p.mountType.toLowerCase().includes(opts.mount!.toLowerCase()));
  }
  if (opts.made === "measure" || opts.madeToMeasure) list = list.filter((p) => p.madeToMeasure);
  if (opts.made === "standard") list = list.filter((p) => !p.madeToMeasure);
  if (opts.blackout) list = list.filter((p) => p.blackout);
  if (opts.privacy && opts.privacy !== "all") {
    list = list.filter((p) => p.privacy === opts.privacy);
  }
  if (opts.q) list = searchProducts(opts.q, list);
  return list;
}
