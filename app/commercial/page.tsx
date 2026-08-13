import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = { title: "Commercial & trade" };

const audiences = [
  { id: "offices", title: "Offices", body: "Window-wall rollers and partition privacy. Measure the mullion before you order a tube." },
  { id: "hotels", title: "Hotels", body: "Layered drape plus shade per key. Contract cloth, repeatable spec — occupancy numbers are not invented here." },
  { id: "multifamily", title: "Multifamily", body: "Unit packages quoted after a typical window schedule. Film for baths, rollers for living glass." },
  { id: "healthcare", title: "Clinics", body: "Privacy cloth and frost film. Not medical devices. Cubicle curtains are quoted, not stocked as a SKU without a matching photo." },
  { id: "retail", title: "Retail & education", body: "Solar control on shopfronts and classrooms. Awnings and screens where the facade photo matches." },
];

export default function CommercialPage() {
  return (
    <section className="section">
      <p className="kicker">Commercial & trade</p>
      <h1 className="display text-4xl mt-2">Explore Commercial Solutions</h1>
      <p className="lede mt-3 mb-10">
        Offices, hotels, multifamily, clinics, and retail glass. Bulk pricing, commercial warranties, installation, and trade inquiries — all quoted. We do not invent volume discounts on this page.
      </p>
      <div className="grid-4 mb-12">
        {audiences.map((a) => (
          <div key={a.id} id={a.id} className="card">
            <div className="card-body">
              <p className="card-name">{a.title}</p>
              <p className="card-desc">{a.body}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="max-w-3xl">
        <h2 className="display text-3xl mb-4">Talk to commercial sales</h2>
        <p className="lede mb-8">
          Tell us the facility, the window schedule, and the opening date. A specialist replies with freight, install, and whether a package or a single run is the right invoice.
        </p>
        <Suspense>
          <QuoteForm commercial />
        </Suspense>
      </div>
    </section>
  );
}
