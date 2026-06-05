import Link from "next/link";
import { MaterialIcon } from "@/components/ui";
import { ROUTES } from "@/lib/constants";
import type { ProductsContent } from "@/lib/content";
import type { Product } from "@/lib/products";
import { ProductSpecifications } from "./ProductSpecifications";

type ProductDetailInfoProps = {
  product: Product;
  breadcrumb: ProductsContent["detailPage"]["breadcrumb"];
  specificationsTitle: ProductsContent["detailPage"]["specificationsTitle"];
};

export function ProductDetailInfo({
  product,
  breadcrumb,
  specificationsTitle,
}: ProductDetailInfoProps) {
  return (
    <div className="z-10 flex flex-col items-start lg:pt-8">
      <nav
        aria-label="Breadcrumb"
        className="font-label-md text-label-md mb-6 flex items-center gap-2 uppercase tracking-wider text-on-surface-variant"
      >
        <Link href={ROUTES.products} className="transition-colors hover:text-tertiary">
          {breadcrumb.productsLabel}
        </Link>
        <MaterialIcon name="chevron_right" className="text-[16px]" />
        <span className="text-tertiary">{product.name}</span>
      </nav>

      <h1 className="font-display-lg-mobile md:font-headline-lg text-display-lg-mobile md:text-headline-lg text-on-surface mb-6">
        {product.name}
      </h1>

      <div className="font-body-md text-body-md mb-10 space-y-6 text-on-surface-variant">
        {product.detail.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>

      <ProductSpecifications
        title={specificationsTitle}
        specifications={product.detail.specifications}
      />
    </div>
  );
}
