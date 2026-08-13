import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section max-w-3xl mx-auto">
      <h1 className="display text-4xl">Page not found</h1>
      <p className="lede mt-3">That opening is not in the showroom.</p>
      <Link href="/shop" className="btn btn-pine mt-6 inline-flex">
        Shop coverings
      </Link>
    </section>
  );
}
