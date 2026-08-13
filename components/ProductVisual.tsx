import Image from "next/image";
import type { Product } from "@/lib/types";

export function ProductVisual({
  product,
  priority = false,
  className = "",
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={product.image}
      alt={product.title}
      width={1600}
      height={1200}
      priority={priority}
      quality={85}
      className={`visual ${className}`}
    />
  );
}
