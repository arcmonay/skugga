import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/content";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const story = getProject(slug);
  return { title: story?.title ?? "Project" };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const story = getProject(slug);
  if (!story) notFound();

  return (
    <article>
      <div className="hero" style={{ minHeight: "62vh" }}>
        <div className="hero-visual">
          <Image src={story.image} alt={story.title} fill sizes="100vw" quality={85} />
        </div>
        <div className="hero-copy">
          <p className="kicker">{story.category}</p>
          <h1>{story.title}</h1>
          <p>{story.dek}</p>
        </div>
      </div>
      <div className="prose-block">
        <p>{story.body}</p>
        <div className="cta-row">
          <Link href="/design" className="btn btn-ink">
            Design your space
          </Link>
          <Link href="/shop" className="btn btn-ghost">
            Shop coverings
          </Link>
        </div>
      </div>
    </article>
  );
}
