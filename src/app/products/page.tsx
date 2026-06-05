import { ProductsCatalog, ProductsPageHeader } from "@/components/products";
import { getProductsContent } from "@/lib/content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getProductsContent();

  return {
    title: content.meta.title,
    description: content.meta.description,
  };
}

export default async function ProductsPage() {
  const content = await getProductsContent();

  return (
    <div className="products-page-bg flex min-h-screen flex-col pt-20">
      <section className="mx-auto w-full max-w-container-max px-margin-mobile md:px-margin-desktop pt-16 pb-12">
        <ProductsPageHeader header={content.header} />
        <ProductsCatalog
          filters={content.filters}
          products={content.products}
          loadMore={content.loadMore}
        />
      </section>
    </div>
  );
}
