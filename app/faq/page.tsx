export const metadata = { title: "FAQ" };

const faqs = [
  {
    q: "Do you sell to homes and businesses?",
    a: "Yes. Each product lists home, commercial, or both. Glass walls and hotel keys should use the quote form.",
  },
  {
    q: "Can I finance shades or drapery?",
    a: "You can apply once a lender is connected. Monthly figures are 36-month illustrations. We do not guarantee approval.",
  },
  {
    q: "Do you install?",
    a: "Trade partners and quoted crews. Motors need a licensed electrician. Skugga does not list invented installer certifications.",
  },
  {
    q: "Is checkout secure?",
    a: "Yes. Card data is handled by the payment processor. High-ticket and made-to-measure orders are often invoiced after a measure.",
  },
  {
    q: "Are these custom?",
    a: "Most listings are made to measure. Enter width and height on the product page. Price scales from the photographed base size.",
  },
  {
    q: "Can I get trade pricing?",
    a: "Ask on the trade form if you install or specify. Discounts are quoted, not listed as invented percentages.",
  },
];

export default function FaqPage() {
  return (
    <section className="section max-w-3xl mx-auto">
      <p className="kicker">Resources</p>
      <h1 className="display text-4xl mt-2 mb-8">FAQ</h1>
      {faqs.map((f) => (
        <div key={f.q} className="border-t border-[var(--line)] py-5">
          <h2 className="font-medium">{f.q}</h2>
          <p className="lede mt-2">{f.a}</p>
        </div>
      ))}
    </section>
  );
}
