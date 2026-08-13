import Link from "next/link";

export const metadata = { title: "Support" };

export default function SupportPage() {
  return (
    <section className="section max-w-3xl mx-auto">
      <p className="kicker">Shading specialists</p>
      <h1 className="display text-4xl mt-2">Support</h1>
      <p className="lede mt-3">
        Spec an opening, confirm a motor circuit, or order a replacement slat. Contact details below are placeholders until the desk is staffed.
      </p>
      <ul className="leading-8 mt-6">
        <li>Measure and mount questions</li>
        <li>Commercial consultations</li>
        <li>Replacement parts</li>
        <li>Warranty registration after delivery</li>
      </ul>
      <p className="mt-6">
        Email: support@skugga.example
        <br />
        Phone: (placeholder) 1-800-000-0000
      </p>
      <div className="cta-row mt-8">
        <Link href="/quote" className="btn btn-pine">
          Talk to a specialist
        </Link>
        <Link href="/faq" className="btn btn-ghost">
          FAQ
        </Link>
      </div>
    </section>
  );
}
