import Image from "next/image";
import Link from "next/link";
import { MaterialIcon } from "@/components/ui";
import type { ProductsContent } from "@/lib/content";
import type { Product } from "@/lib/products";
import { getProductDetailPath } from "@/lib/products";

type RelatedProductCardProps = {
  product: Product;
};

function RelatedProductCard({ product }: RelatedProductCardProps) {
  const detailPath = getProductDetailPath(product.slug);

  return (
    <Link
      href={detailPath}
      className="group card-hover-shadow flex h-full cursor-pointer flex-col overflow-hidden rounded-[24px] border border-outline-variant/50 bg-surface-container-lowest"
    >
      <div className="relative h-64 overflow-hidden bg-surface-variant">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="flex flex-grow flex-col p-6">
        <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">
          {product.name}
        </h3>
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

type RelatedProductsProps = {
  products: Product[];
  section: ProductsContent["detailPage"]["relatedSection"];
};

export function RelatedProducts({ products, section }: RelatedProductsProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section className="stone-texture bg-surface-container-low py-section-padding texture-overlay">
      <div className="mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
        <div className="mb-12 text-center md:text-left">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">
            {section.title}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            {section.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {products.map((product) => (
            <RelatedProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
