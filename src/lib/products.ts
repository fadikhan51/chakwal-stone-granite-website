import type { ProductsContent } from "@/lib/content";

export type Product = ProductsContent["products"][number];
export type ProductFilter = ProductsContent["filters"][number];
export type ProductCategory = Product["category"] | "all";

export function filterProducts(
  products: Product[],
  activeFilter: ProductCategory,
): Product[] {
  if (activeFilter === "all") {
    return products;
  }

  return products.filter((product) => product.category === activeFilter);
}

export function getProductDetailPath(slug: string): string {
  return `/products/${slug}`;
}

export function findProductBySlug(
  products: Product[],
  slug: string,
): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(
  products: Product[],
  currentSlug: string,
  relatedSlugs: string[],
): Product[] {
  return relatedSlugs
    .map((slug) => findProductBySlug(products, slug))
    .filter((product): product is Product => product !== undefined && product.slug !== currentSlug)
    .slice(0, 3);
}
