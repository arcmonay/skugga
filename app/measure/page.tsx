import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = { title: "Measure your windows" };

export default function MeasurePage() {
  return (
    <section className="section">
      <p className="kicker">Studio · Measure</p>
      <h1 className="display text-4xl mt-2">Measure the opening</h1>
      <p className="lede mt-3 mb-8">
        Inside mount, outside mount, and what to write down before cloth is cut.
        Glass walls and bays still need a trade measure.
      </p>
      <Image
        src="/media/catalog/window-wall.jpg"
        alt="Nordic living room with a floor-to-ceiling window wall that needs measuring"
        width={1600}
        height={1000}
        className="visual mb-10 max-w-5xl"
      />
      <div className="prose-block" style={{ paddingLeft: 0 }}>
        <h2>Three widths, three heights</h2>
        <p>
          Measure the opening in three places. Use the smallest width for an inside mount. Height is top of the frame to the sill, or to the floor for a puddle drape. Deduct only what the product page asks.
        </p>
        <h2>Depth</h2>
        <p>
          Roller cassettes and venetian headrails need a pocket. If your photo does not look like the deep black frame on the Linea listing, check depth before you order.
        </p>
        <div className="cta-row mt-8">
          <Link href="/guides/how-to-measure-windows" className="btn btn-pine">
            Full measuring guide
          </Link>
          <Link href="/shop?measure=1" className="btn btn-ghost">
            Shop made to measure
          </Link>
        </div>
        <h2 id="help">Need Help Measuring?</h2>
        <p>
          Request a measuring visit or a video walkthrough. This is a service quote, not an install booking until confirmed.
        </p>
      </div>
      <div className="max-w-3xl mt-8">
        <Suspense>
          <QuoteForm />
        </Suspense>
      </div>
    </section>
  );
}
