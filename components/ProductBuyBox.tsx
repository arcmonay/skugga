"use client";

import { useState } from "react";
import Link from "next/link";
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
        <p className="mt-4 text-xl" style={{ fontFamily: "var(--font-display)" }}>
          Quote on request
        </p>
      ) : (
        <p className="mt-4">
          <span className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>
            {formatMoney(price)}
          </span>
          {product.financing ? (
            <span className="block mt-1 text-[var(--oak)]">
              {monthlyLabel(Math.max(12, Math.round(price / 36)))}
            </span>
          ) : null}
        </p>
      )}
      <p className="mt-2 text-sm text-[var(--mute)]">
        {product.inStock ? "In stock" : "Built to order"} · {product.leadTime}
      </p>
      <p className="mt-3 text-sm text-[var(--mute)]">
        Light {product.lightControl.toLowerCase()} · Privacy {product.privacy.toLowerCase()}
        {product.madeToMeasure ? " · Configure width & height below" : ""}
      </p>
      {!product.quoteOnly ? <Configurator product={product} onChange={setConfig} /> : null}
      <AddToCartButton product={product} config={config} />
      <p className="mt-3">
        <Link href="/measure" className="chapter-link">
          How to measure this opening
        </Link>
      </p>
      <p className="text-[0.75rem] text-[var(--mute)] mt-4">{financeDisclaimer()}</p>
    </>
  );
}
