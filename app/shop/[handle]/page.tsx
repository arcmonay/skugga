import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { ProductGrid } from "@/components/ProductCard";
import { ProductVisual } from "@/components/ProductVisual";
import { getCollection, getComplementary, getProduct, getProducts } from "@/lib/products";

export function generateStaticParams() {
  return getProducts().map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[handle]">) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) return { title: "Covering" };
  return { title: product.title, description: product.description };
}

export default async function ProductPage({ params }: PageProps<"/shop/[handle]">) {
  const { handle } = await params;
  const product = getProduct(handle);
  if (!product) notFound();
  const collection = getCollection(product.collection);
  const related = getComplementary(product, 4);

  return (
    <>
      <article className="pdp">
        <div className="pdp-gallery">
          <ProductVisual product={product} priority />
          <div className="pdp-lightbar" aria-label="Light and privacy">
            <div>
              <strong>Light</strong>
              <span>{product.lightControl}</span>
            </div>
            <div>
              <strong>Privacy</strong>
              <span>{product.privacy}</span>
            </div>
            <div>
              <strong>Measure</strong>
              <span>{product.madeToMeasure ? "Made to measure" : "Standard size"}</span>
            </div>
          </div>
        </div>
        <div className="spec-rail">
          <p className="kicker">
            Plate ·{" "}
            {collection ? (
              <Link href={`/departments/${collection.handle}`}>{collection.title}</Link>
            ) : (
              "Skugga"
            )}
          </p>
          <h1>{product.title.replace("Skugga ", "")}</h1>
          <p className="lede mt-3">{product.description}</p>
          <ProductBuyBox product={product} />
          <ul className="spec-list">
            {[
              ["SKU", product.sku],
              ["Type", product.productType],
              ["Light", product.lightControl],
              ["Privacy", product.privacy],
              ["Motor", product.motorized ? "Included" : product.motorizationAvailable ? "Optional" : "Manual"],
              ["Mount", product.mountType],
              ["Measure", product.madeToMeasure ? "Made to measure" : "Standard"],
              ["Use", product.useCase === "professional" ? "Commercial" : product.useCase === "home" ? "Home" : "Home & commercial"],
              ["Dimensions", product.dimensions],
              ["Warranty", `${product.warrantyYears} year limited`],
              ["Shipping", product.shipping],
            ].map(([label, value]) => (
              <li key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <div className="prose-block">
        <h2>Configure this opening</h2>
        <p>
          Width, height, fabric, and mount live in the rail above. Configured price
          scales from the photographed base size when the treatment is made to measure.
          Motorization is optional where noted — electrical work is a licensed trade you hire.
        </p>
        <h2>Is this right for this opening?</h2>
        <p>
          This {product.productType.toLowerCase()} is specified for {product.intendedUsers.join(", ").toLowerCase()}. Typical rooms: {product.audiences.join(", ")}. The catalog photo is this treatment or this glass — not a generic lifestyle collage.
        </p>
        <h2>Overview</h2>
        <p>
          {product.description} {product.highlight}.
        </p>
        <h2>What’s included</h2>
        <ul>
          {product.included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>Installation</h2>
        <p>{product.installation}</p>
        <h2>Shipping</h2>
        <p>{product.shipping}</p>
        <h2>Replacement parts</h2>
        <p>{product.replacementParts}</p>
        <h2>Customer reviews</h2>
        <p>{product.reviewsPlaceholder}</p>
        <h2>FAQ</h2>
        {product.faqs.map((f) => (
          <p key={f.q}>
            <strong>{f.q}</strong>
            <br />
            {f.a}
          </p>
        ))}
      </div>

      {related.length ? (
        <section className="section">
          <div className="section-head">
            <h2 className="display text-3xl">Complementary plates</h2>
          </div>
          <ProductGrid products={related} />
        </section>
      ) : null}
    </>
  );
}
