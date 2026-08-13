export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="section max-w-3xl mx-auto">
      <p className="kicker">Chapter · Skugga</p>
      <h1 className="display text-4xl mt-2">Shade as architecture</h1>
      <p className="lede mt-3">
        Skugga is Swedish for shade. We are a Nordic architectural shading house —
        a light-study catalog of blinds, shades, drapery, film, exterior louvers,
        screens, and motorization for homeowners, installers, designers, builders,
        and commercial floors.
      </p>
      <p className="lede mt-4">
        The site is organized as a monograph: Ljus (treatments), Skugga (the house),
        Rum (rooms, trade, commercial). We do not invent awards, installer credentials,
        or celebrity rooms. Each listing uses a photograph of the treatment or the
        opening it belongs to.
      </p>
    </section>
  );
}
