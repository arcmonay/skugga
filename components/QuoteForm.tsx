"use client";

import { FormEvent, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getProducts } from "@/lib/products-client";

export function QuoteForm({
  commercial = false,
  trade = false,
}: {
  commercial?: boolean;
  trade?: boolean;
}) {
  const params = useSearchParams();
  const preset = params.get("machine") ?? "";
  const [sent, setSent] = useState(false);
  const machines = getProducts().filter((p) => p.price >= 200);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <p className="lede">
        Request received. A shading specialist will reply with availability, measure notes, and freight. This is not an approval, a quote of record, or a trade account until reviewed.
      </p>
    );
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        {trade ? "Company" : commercial ? "Facility" : "Household or business"}
        <input name="business" placeholder={trade ? "Installer, designer, builder…" : commercial ? "Office, hotel, property…" : "Home, studio"} />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      {commercial || trade ? (
        <label>
          {trade ? "Trade type" : "Facility type"}
          <select name="facility">
            <option value="">Select</option>
            {trade ? (
              <>
                <option>Installer</option>
                <option>Interior designer</option>
                <option>Builder / GC</option>
                <option>Property manager</option>
                <option>Architect</option>
              </>
            ) : (
              <>
                <option>Office</option>
                <option>Hotel</option>
                <option>Multifamily</option>
                <option>Healthcare / clinic (privacy cloth only)</option>
                <option>Retail</option>
                <option>Education</option>
              </>
            )}
          </select>
        </label>
      ) : null}
      <label>
        Product or package
        <select name="machine" defaultValue={preset}>
          <option value="">Help me spec the openings</option>
          {machines.map((p) => (
            <option key={p.handle} value={p.handle}>
              {p.title} — {p.quoteOnly ? "quote" : `$${p.price.toLocaleString()}`}
            </option>
          ))}
        </select>
      </label>
      <label>
        Notes
        <textarea name="notes" placeholder="Widths, heights, mount, motor, delivery window, quantity of openings…" />
      </label>
      <button type="submit" className="btn btn-ink justify-self-start">
        {trade ? "Request a trade quote" : commercial ? "Request a commercial quote" : "Request a quote"}
      </button>
    </form>
  );
}
