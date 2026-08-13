"use client";

import Link from "next/link";
import { useCompare } from "@/lib/compare-context";
import { formatMoney, getProduct } from "@/lib/products-client";

const rows: { key: string; label: string; value: (h: string) => string }[] = [
  {
    key: "price",
    label: "Price",
    value: (h) => {
      const p = getProduct(h);
      return p ? (p.quoteOnly ? "Quote" : formatMoney(p.price)) : "—";
    },
  },
  { key: "type", label: "Type", value: (h) => getProduct(h)?.productType ?? "—" },
  { key: "light", label: "Light control", value: (h) => getProduct(h)?.lightControl ?? "—" },
  { key: "privacy", label: "Privacy", value: (h) => getProduct(h)?.privacy ?? "—" },
  {
    key: "motor",
    label: "Motorization",
    value: (h) => {
      const p = getProduct(h);
      if (!p) return "—";
      if (p.motorized) return "Included";
      if (p.motorizationAvailable) return "Optional";
      return "Manual";
    },
  },
  { key: "mount", label: "Mount", value: (h) => getProduct(h)?.mountType ?? "—" },
  {
    key: "measure",
    label: "Made to measure",
    value: (h) => (getProduct(h)?.madeToMeasure ? "Yes" : "Standard"),
  },
  { key: "use", label: "Home / commercial", value: (h) => getProduct(h)?.useCase ?? "—" },
  { key: "dim", label: "Dimensions", value: (h) => getProduct(h)?.dimensions ?? "—" },
  {
    key: "warranty",
    label: "Warranty",
    value: (h) => {
      const p = getProduct(h);
      return p ? `${p.warrantyYears} year limited` : "—";
    },
  },
];

export default function ComparePage() {
  const { handles, clear } = useCompare();

  if (!handles.length) {
    return (
      <section className="section">
        <h1 className="display text-4xl">Compare coverings</h1>
        <p className="lede mt-3">Add up to three treatments from any product page.</p>
        <Link href="/shop" className="btn btn-pine mt-6 inline-flex">
          Shop coverings
        </Link>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="section-head">
        <h1 className="display text-4xl">Compare</h1>
        <button type="button" className="btn btn-ghost" onClick={clear}>
          Clear
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Feature</th>
              {handles.map((h) => (
                <th key={h}>
                  <Link href={`/shop/${h}`}>{getProduct(h)?.title.replace("Skugga ", "")}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                <td>{row.label}</td>
                {handles.map((h) => (
                  <td key={h}>{row.value(h)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
