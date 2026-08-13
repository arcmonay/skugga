import Link from "next/link";

export const metadata = { title: "Warranty" };

export default function WarrantyPage() {
  return (
    <section className="section max-w-3xl mx-auto">
      <p className="kicker">Trust</p>
      <h1 className="display text-4xl mt-2">Warranty</h1>
      <p className="lede mt-3">
        Most Skugga treatments carry a one- to three-year limited warranty on hardware and motors, as listed on the product page. Fabrics, slats, and wear parts are sold separately (placeholder until inventory is live).
      </p>
      <p className="mt-6 leading-7">
        Warranty does not cover misuse, water, or unlicensed electrical work on motors. Register the order with support after delivery. For freight damage, photograph the carton before signing.
      </p>
      <Link href="/support" className="btn btn-pine mt-8 inline-flex">
        Contact support
      </Link>
    </section>
  );
}
