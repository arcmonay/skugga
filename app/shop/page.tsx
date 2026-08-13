import { Suspense } from "react";
import { ProductGrid } from "@/components/ProductCard";
import { ShopFilters } from "@/components/ShopFilters";
import { getCollections, getProducts } from "@/lib/products";
import { filterProducts } from "@/lib/search";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export const metadata = { title: "Shop window coverings" };

export default async function ShopPage({ searchParams }: Props) {
  const sp = await searchParams;
  const collection = typeof sp.collection === "string" ? sp.collection : "all";
  const q = typeof sp.q === "string" ? sp.q : "";
  const useCase = typeof sp.use === "string" ? sp.use : "all";
  const light = typeof sp.light === "string" ? sp.light : "all";
  const max = typeof sp.max === "string" ? Number(sp.max) : undefined;
  const min = typeof sp.min === "string" ? Number(sp.min) : undefined;
  let products = filterProducts(getProducts(), {
    collection,
    q,
    useCase,
    light,
    inStock: sp.stock === "1",
    motor: sp.motor === "1" ? "1" : undefined,
    made: sp.measure === "1" ? "measure" : undefined,
    maxPrice: max,
    minPrice: min,
  });
  if (sp.sort === "trending") {
    products = [...products].sort((a, b) => Number(b.trending) - Number(a.trending));
  }
  if (sp.sort === "featured") {
    products = [...products].sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  return (
    <div className="shop-layout">
      <Suspense>
        <ShopFilters collections={getCollections()} />
      </Suspense>
      <div className="section" style={{ paddingTop: "1.5rem" }}>
        <p className="kicker">Plate catalog</p>
        <h1 className="display text-4xl mb-2">Window coverings</h1>
        <p className="lede mb-8">
          {products.length} plates. Each photograph is the treatment or the opening it belongs to — measured light, not a factory thumbnail.
        </p>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
