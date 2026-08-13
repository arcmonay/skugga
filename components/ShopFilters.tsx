"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { Collection } from "@/lib/types";

export function ShopFilters({ collections }: { collections: Collection[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const active = params.get("collection") ?? "all";
  const q = params.get("q") ?? "";
  const useCase = params.get("use") ?? "all";
  const light = params.get("light") ?? "all";

  function update(next: Record<string, string | undefined>) {
    const sp = new URLSearchParams(params.toString());
    const merged = {
      collection: next.collection ?? active,
      q: next.q ?? q,
      use: next.use ?? useCase,
      light: next.light ?? light,
      stock: next.stock ?? params.get("stock") ?? "",
      motor: next.motor ?? params.get("motor") ?? "",
      measure: next.measure ?? params.get("measure") ?? "",
      max: next.max ?? params.get("max") ?? "",
      min: next.min ?? params.get("min") ?? "",
    };
    if (!merged.collection || merged.collection === "all") sp.delete("collection");
    else sp.set("collection", merged.collection);
    if (!merged.q) sp.delete("q");
    else sp.set("q", merged.q);
    if (!merged.use || merged.use === "all") sp.delete("use");
    else sp.set("use", merged.use);
    if (!merged.light || merged.light === "all") sp.delete("light");
    else sp.set("light", merged.light);
    if (merged.stock) sp.set("stock", "1");
    else sp.delete("stock");
    if (merged.motor) sp.set("motor", "1");
    else sp.delete("motor");
    if (merged.measure) sp.set("measure", "1");
    else sp.delete("measure");
    if (merged.max) sp.set("max", merged.max);
    else sp.delete("max");
    if (merged.min) sp.set("min", merged.min);
    else sp.delete("min");
    router.push(`/shop?${sp.toString()}`);
  }

  return (
    <aside className="filters">
      <h2>Filter</h2>
      <button type="button" className={active === "all" ? "is-active" : ""} onClick={() => update({ collection: "all" })}>
        All coverings
      </button>
      {collections.map((c) => (
        <button
          key={c.handle}
          type="button"
          className={active === c.handle ? "is-active" : ""}
          onClick={() => update({ collection: c.handle })}
        >
          {c.title}
        </button>
      ))}
      <label className="mt-6 block">
        <span>Search</span>
        <input
          type="search"
          defaultValue={q}
          placeholder="roller under $500"
          onChange={(e) => update({ q: e.target.value })}
        />
      </label>
      <label className="mt-4 block">
        <span>Home / Commercial</span>
        <select value={useCase} onChange={(e) => update({ use: e.target.value })}>
          <option value="all">Home & commercial</option>
          <option value="home">Home</option>
          <option value="professional">Commercial</option>
        </select>
      </label>
      <label className="mt-4 block">
        <span>Light control</span>
        <select value={light} onChange={(e) => update({ light: e.target.value })}>
          <option value="all">Any</option>
          <option value="blackout">Blackout</option>
          <option value="light-filtering">Light-filtering</option>
          <option value="sheer">Sheer</option>
          <option value="solar">Solar</option>
          <option value="adjustable">Adjustable slats</option>
        </select>
      </label>
      <label className="mt-4 block">
        <span>Price</span>
        <select
          value={params.get("max") ?? ""}
          onChange={(e) => update({ max: e.target.value, min: "" })}
        >
          <option value="">Any</option>
          <option value="300">Under $300</option>
          <option value="1000">Under $1,000</option>
          <option value="5000">Under $5,000</option>
        </select>
      </label>
      <button
        type="button"
        className={params.get("motor") ? "is-active mt-3" : "mt-3"}
        onClick={() => update({ motor: params.get("motor") ? "" : "1" })}
      >
        Motorization available
      </button>
      <button
        type="button"
        className={params.get("measure") ? "is-active" : ""}
        onClick={() => update({ measure: params.get("measure") ? "" : "1" })}
      >
        Made to measure
      </button>
      <button
        type="button"
        className={params.get("stock") ? "is-active" : ""}
        onClick={() => update({ stock: params.get("stock") ? "" : "1" })}
      >
        Availability — in stock
      </button>
    </aside>
  );
}
