import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/content";

export const metadata = { title: "Projects & inspiration" };

export default function ProjectsPage() {
  return (
    <section className="section">
      <p className="kicker">Editorial</p>
      <h1 className="display text-4xl mt-2">Projects & Inspiration</h1>
      <p className="lede mt-3 mb-10">
        Spaces that show how light, privacy, and shading sit in a room. These are catalog photographs, not invented case studies or awards.
      </p>
      <div className="grid-4">
        {projects.map((story) => (
          <Link key={story.slug} href={`/projects/${story.slug}`} className="card">
            <Image src={story.image} alt={story.title} width={800} height={600} className="visual" />
            <div className="card-body">
              <p className="kicker">{story.category}</p>
              <p className="card-name mt-1">{story.title}</p>
              <p className="card-desc">{story.dek}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
