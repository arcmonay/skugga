import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/content";

export const metadata = { title: "Design your space" };

export default function DesignPage() {
  return (
    <section className="section">
      <p className="kicker">Inspiration</p>
      <h1 className="display text-4xl mt-2">Design Your Space</h1>
      <p className="lede mt-3 mb-10">
        Rooms we photographed — not invented case studies. Pair a roller with drapery, or keep the glass quiet with a single cassette.
      </p>
      <div className="grid-4">
        {projects.map((story) => (
          <article key={story.slug} className="card">
            <Image src={story.image} alt={story.title} width={800} height={600} className="visual" />
            <div className="card-body">
              <p className="kicker">{story.category}</p>
              <p className="card-name mt-2">{story.title}</p>
              <p className="card-desc">{story.body}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="cta-row mt-10 justify-center">
        <Link href="/packages" className="btn btn-pine">
          See packages
        </Link>
        <Link href="/contact" className="btn btn-ghost">
          Talk through a room
        </Link>
      </div>
    </section>
  );
}
