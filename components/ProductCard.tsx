import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { QuickAdd } from "@/components/QuickAdd";
import { formatMoney } from "@/lib/products";
import { monthlyLabel } from "@/lib/finance";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.handle}`} className="product-card">
      <div className="media plate-frame">
        <QuickAdd product={product} />
        {product.motorized || product.motorizationAvailable ? (
          <span className="flag">Motorization</span>
        ) : null}
        <ProductVisual product={product} />
      </div>
      <div className="product-body">
        <p className="kicker">{product.productType}</p>
        <p className="product-name mt-1">{product.title.replace("Skugga ", "")}</p>
        <p className="product-meta">{product.highlight}</p>
        <div className="product-price">
          {product.quoteOnly ? (
            <strong>Request a quote</strong>
          ) : (
            <>
              <strong>{formatMoney(product.price)}</strong>
              <span>
                {product.financing ? `${monthlyLabel(product.monthly)} · ` : ""}
                {product.madeToMeasure ? "Made to measure · " : ""}
                {product.lightControl}
              </span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}

export function ProductGrid({
  products,
  dense = false,
}: {
  products: Product[];
  dense?: boolean;
}) {
  return (
    <div className={dense ? "plate-grid dense product-grid" : "product-grid"}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
