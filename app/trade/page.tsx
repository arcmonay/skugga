import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = { title: "Trade & installer program" };

export default function TradePage() {
  return (
    <section className="section">
      <p className="kicker">Partners</p>
      <h1 className="display text-4xl mt-2">Become a Trade Partner</h1>
      <p className="lede mt-3 mb-10">
        Installers, interior designers, builders, property managers, and architects. Net terms and trade pricing are quoted after review — not listed as invented percentages.
      </p>
      <div className="grid-4 mb-12">
        <Image src="/media/trade.jpg" alt="Installation tools on a job site" width={1200} height={800} className="visual col-span-full" />
      </div>
      <div className="max-w-3xl">
        <h2 className="display text-3xl mb-4">What we ask</h2>
        <p className="lede mb-6">
          License where your state requires it, a typical window schedule, and whether you install or specify. Skugga does not publish fake installer certifications. The drill in the photo is a job-site still — we do not sell that tool.
        </p>
        <div className="cta-row mb-10">
          <Link href="/quote" className="btn btn-pine">
            Request a Trade Quote
          </Link>
          <Link href="/guides/trade-partner-basics" className="btn btn-ghost">
            Trade guide
          </Link>
        </div>
        <Suspense>
          <QuoteForm trade />
        </Suspense>
      </div>
    </section>
  );
}
