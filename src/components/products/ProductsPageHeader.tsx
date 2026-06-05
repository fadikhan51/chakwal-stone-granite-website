import type { ProductsContent } from "@/lib/content";

type ProductsPageHeaderProps = {
  header: ProductsContent["header"];
};

export function ProductsPageHeader({ header }: ProductsPageHeaderProps) {
  return (
    <div className="max-w-3xl">
      <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6">
        {header.title}
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant">
        {header.description}
      </p>
    </div>
  );
}
