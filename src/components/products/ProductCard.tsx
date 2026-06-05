import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/ui";
import { getProductDetailPath } from "@/lib/products";
import type { Product } from "@/lib/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const detailPath = getProductDetailPath(product.slug);

  return (
    <Link
      href={detailPath}
      className="group card-hover-shadow flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-outline-variant/50 bg-surface-container-lowest"
    >
      <div className="relative h-80 overflow-hidden bg-surface-variant">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="flex flex-grow flex-col p-6">
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
          {product.name}
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-outline-variant/30 pt-4">
          <span className="font-label-md text-label-md text-on-surface-variant">
            {product.categoryLabel}
          </span>
          <span className="font-label-md text-label-md inline-flex items-center gap-1 border-b border-tertiary pb-0.5 text-tertiary transition-colors group-hover:text-on-tertiary-container">
            View Details
            <MaterialIcon name="arrow_forward" className="text-[16px]" />
          </span>
        </div>
      </div>
    </Link>
  );
}
