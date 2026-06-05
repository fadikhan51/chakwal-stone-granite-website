import {
  ProductDetailInfo,
  ProductGallery,
  RelatedProducts,
} from "@/components/products/detail";
import { getProductsContent } from "@/lib/content";
import { findProductBySlug, getRelatedProducts } from "@/lib/products";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const content = await getProductsContent();

  return content.products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getProductsContent();
  const product = findProductBySlug(content.products, slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} - Chakwal Stone & Granite Co.`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const content = await getProductsContent();
  const product = findProductBySlug(content.products, slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(
    content.products,
    product.slug,
    product.detail.relatedSlugs,
  );

  const { detailPage } = content;

  return (
    <div className="products-page-bg flex min-h-screen flex-col pt-20 md:pt-24">
      <section className="mx-auto max-w-container-max px-margin-mobile py-12 md:px-margin-desktop">
        <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-2 lg:gap-16">
          <ProductGallery gallery={product.detail.gallery} productName={product.name} />
          <ProductDetailInfo
            product={product}
            breadcrumb={detailPage.breadcrumb}
            specificationsTitle={detailPage.specificationsTitle}
          />
        </div>
      </section>

      <RelatedProducts products={relatedProducts} section={detailPage.relatedSection} />
    </div>
  );
}
