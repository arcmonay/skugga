import catalog from "@/data/catalog.json";
import type { Catalog, Collection, Product } from "@/lib/types";

const data = catalog as Catalog;

export function getCollections(): Collection[] {
  return data.collections;
}

export function getCollection(handle: string): Collection | undefined {
  return data.collections.find((c) => c.handle === handle);
}

export function getProducts(): Product[] {
  return data.products;
}

export function getProduct(handle: string): Product | undefined {
  return data.products.find((p) => p.handle === handle);
}

export function getProductsByCollection(handle: string): Product[] {
  return data.products.filter((p) => p.collection === handle);
}

export function getFeaturedProducts(limit = 8): Product[] {
  const featured = data.products.filter((p) => p.featured && !p.quoteOnly);
  if (featured.length >= limit) return featured.slice(0, limit);
  return data.products.filter((p) => !p.quoteOnly).slice(0, limit);
}

export function getTrendingProducts(limit = 6): Product[] {
  const trending = data.products.filter((p) => p.trending);
  if (trending.length >= limit) return trending.slice(0, limit);
  return data.products.slice(0, limit);
}

export function complementaryProducts(product: Product, limit = 4): Product[] {
  return getComplementary(product, limit);
}

export function getComplementary(product: Product, limit = 4): Product[] {
  const tags = new Set(product.complementaryTags);
  const scored = data.products
    .filter((p) => p.id !== product.id)
    .map((p) => {
      let score = 0;
      if (tags.has(p.collection)) score += 3;
      if (p.motorizationAvailable && product.collection !== "motorization") score += 1;
      if (product.collection === "drapery" && p.collection === "hardware") score += 4;
      if (product.collection === "shades" && p.collection === "motorization") score += 4;
      if (product.collection === "blinds" && p.collection === "installation") score += 2;
      if (product.collection === "shades" && p.collection === "installation") score += 2;
      if (product.collection === "exterior" && p.collection === "motorization") score += 3;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.p);
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function collectionTitle(handle: string): string {
  return getCollection(handle)?.title ?? handle;
}

export function displayTitle(product: Product): string {
  return product.title.replace(/^Skugga\s+/, "");
}
