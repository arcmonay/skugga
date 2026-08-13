"use client";

import { useMemo, useState } from "react";
import { MOTOR_ADDON, configuredPrice } from "@/lib/config-price";
import { formatMoney } from "@/lib/products-client";
import type { CartConfig, Product } from "@/lib/types";

export function Configurator({
  product,
  onChange,
}: {
  product: Product;
  onChange: (config: CartConfig) => void;
}) {
  const [width, setWidth] = useState(product.baseWidth);
  const [height, setHeight] = useState(product.baseHeight);
  const [fabric, setFabric] = useState(product.fabrics[0] ?? "");
  const [mount, setMount] = useState(product.mountType);
  const [motorized, setMotorized] = useState(product.motorized);
  const [control, setControl] = useState(product.controlMethods[0] ?? "");

  const config: CartConfig = useMemo(
    () => ({ width, height, fabric, mount, motorized, control }),
    [width, height, fabric, mount, motorized, control],
  );

  const price = configuredPrice(product, config);

  function push(next: CartConfig) {
    onChange(next);
  }

  return (
    <div className="config-grid">
      {product.madeToMeasure ? (
        <>
          <label>
            Width (in)
            <input
              type="number"
              min={12}
              max={240}
              value={width}
              onChange={(e) => {
                const w = Number(e.target.value);
                setWidth(w);
                push({ ...config, width: w });
              }}
            />
          </label>
          <label>
            Height (in)
            <input
              type="number"
              min={12}
              max={168}
              value={height}
              onChange={(e) => {
                const h = Number(e.target.value);
                setHeight(h);
                push({ ...config, height: h });
              }}
            />
          </label>
        </>
      ) : null}
      {product.fabrics.length > 1 ? (
        <label>
          Fabric / finish
          <select
            value={fabric}
            onChange={(e) => {
              setFabric(e.target.value);
              push({ ...config, fabric: e.target.value });
            }}
          >
            {product.fabrics.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        Mount
        <select
          value={mount}
          onChange={(e) => {
            setMount(e.target.value);
            push({ ...config, mount: e.target.value });
          }}
        >
          <option>{product.mountType}</option>
          <option>Inside mount</option>
          <option>Outside mount</option>
          <option>Ceiling mount</option>
        </select>
      </label>
      {product.motorizationAvailable && !product.motorized ? (
        <label>
          Motorization
          <select
            value={motorized ? "yes" : "no"}
            onChange={(e) => {
              const on = e.target.value === "yes";
              setMotorized(on);
              push({ ...config, motorized: on });
            }}
          >
            <option value="no">Manual</option>
            <option value="yes">Motorized (+{formatMoney(MOTOR_ADDON)})</option>
          </select>
        </label>
      ) : null}
      {product.controlMethods.length > 1 ? (
        <label>
          Control
          <select
            value={control}
            onChange={(e) => {
              setControl(e.target.value);
              push({ ...config, control: e.target.value });
            }}
          >
            {product.controlMethods.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      ) : null}
      <p className="col-span-full text-sm text-[var(--muted)]">
        Configured price {formatMoney(price)}
        {product.madeToMeasure ? " · scales with area from the listed base size" : ""}.
      </p>
    </div>
  );
}
