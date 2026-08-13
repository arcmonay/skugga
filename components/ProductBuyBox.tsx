"use client";

import { useState } from "react";
import { AddToCartButton } from "@/components/AddToCartButton";
import { Configurator } from "@/components/Configurator";
import { configuredPrice } from "@/lib/config-price";
import { financeDisclaimer, monthlyLabel } from "@/lib/finance";
import { formatMoney } from "@/lib/products-client";
import type { CartConfig, Product } from "@/lib/types";

export function ProductBuyBox({ product }: { product: Product }) {
  const [config, setConfig] = useState<CartConfig>({
    width: product.baseWidth,
    height: product.baseHeight,
    fabric: product.fabrics[0],
    mount: product.mountType,
    motorized: product.motorized,
    control: product.controlMethods[0],
  });
  const price = configuredPrice(product, config);

  return (
    <>
      {product.quoteOnly ? (
        <p className="mt-4 text-xl font-medium">Quote on request</p>
      ) : (
        <p className="mt-4">
          <span className="text-2xl">{formatMoney(price)}</span>
          {product.financing ? (
            <span className="block mt-1 text-[var(--pine)]">{monthlyLabel(Math.max(12, Math.round(price / 36)))}</span>
          ) : null}
        </p>
      )}
      <p className="mt-2 text-sm text-[var(--muted)]">
        {product.inStock ? "In stock" : "Built to order"} · {product.leadTime}
      </p>
      {!product.quoteOnly ? <Configurator product={product} onChange={setConfig} /> : null}
      <AddToCartButton product={product} config={config} />
      <p className="text-[0.75rem] text-[var(--muted)] mt-4">{financeDisclaimer()}</p>
    </>
  );
}
