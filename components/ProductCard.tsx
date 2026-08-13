import Link from "next/link";
import { ProductVisual } from "@/components/ProductVisual";
import { QuickAdd } from "@/components/QuickAdd";
import { formatMoney } from "@/lib/products";
import { monthlyLabel } from "@/lib/finance";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const plate = String(index + 1).padStart(2, "0");

  return (
    <Link href={`/shop/${product.handle}`} className="plate">
      <div className="plate-frame">
        <QuickAdd product={product} />
        {product.motorized || product.motorizationAvailable ? (
          <span className="flag">Motorization</span>
        ) : null}
        <ProductVisual product={product} />
      </div>
      <div className="plate-caption">
        <span className="plate-no">{plate}</span>
        <div>
          <p className="kicker">{product.productType}</p>
          <p className="plate-name mt-1">{product.title.replace("Skugga ", "")}</p>
          <p className="plate-desc">{product.highlight}</p>
          <div className="plate-price">
            {product.quoteOnly ? (
              <strong>Request a quote</strong>
            ) : (
              <>
                <strong>{formatMoney(product.price)}</strong>
                <span>
                  {product.financing ? `${monthlyLabel(product.monthly)} · ` : ""}
                  {product.madeToMeasure ? "Made to measure · " : ""}
                  {product.lightControl} · {product.privacy}
                </span>
              </>
            )}
          </div>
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
    <div className={dense ? "plate-grid dense" : "plate-grid"}>
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i} />
      ))}
    </div>
  );
}
