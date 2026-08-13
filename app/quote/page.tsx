import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = { title: "Request a trade quote" };

export default function QuotePage() {
  return (
    <section className="section max-w-3xl mx-auto">
      <p className="kicker">Specialist desk</p>
      <h1 className="display text-4xl mt-2">Request a Trade Quote</h1>
      <p className="lede mt-3 mb-8">
        For glass walls, motorized runs, hospitality keys, and anything over a few openings, a quote is the right path. Tell us widths, heights, mount, and whether you need a trade account. This form does not approve financing.
      </p>
      <Suspense>
        <QuoteForm trade />
      </Suspense>
    </section>
  );
}
