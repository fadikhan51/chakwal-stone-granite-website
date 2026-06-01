import type commonContent from "@/content/common.json";
import type homeContent from "@/content/home.json";
import type navigationContent from "@/content/navigation.json";
import type productsContent from "@/content/products.json";
import type projectsContent from "@/content/projects.json";
import type reviewsContent from "@/content/reviews.json";

export type CommonContent = typeof commonContent;
export type NavigationContent = typeof navigationContent;
export type HomeContent = typeof homeContent;
export type ProductsContent = typeof productsContent;
export type ReviewsContent = typeof reviewsContent;
export type ProjectsContent = typeof projectsContent;

export type ContentKey = "common" | "navigation" | "home" | "products" | "reviews" | "projects";

const contentLoaders: Record<ContentKey, () => Promise<unknown>> = {
  common: () => import("@/content/common.json").then((m) => m.default),
  navigation: () => import("@/content/navigation.json").then((m) => m.default),
  home: () => import("@/content/home.json").then((m) => m.default),
  products: () => import("@/content/products.json").then((m) => m.default),
  reviews: () => import("@/content/reviews.json").then((m) => m.default),
  projects: () => import("@/content/projects.json").then((m) => m.default),
};

type ContentMap = {
  common: CommonContent;
  navigation: NavigationContent;
  home: HomeContent;
  products: ProductsContent;
  reviews: ReviewsContent;
  projects: ProjectsContent;
};

export async function getContent<K extends ContentKey>(key: K): Promise<ContentMap[K]> {
  const loader = contentLoaders[key];
  return (await loader()) as ContentMap[K];
}

export async function getCommonContent() {
  return getContent("common");
}

export async function getNavigationContent() {
  return getContent("navigation");
}

export async function getHomeContent() {
  return getContent("home");
}

export async function getProductsContent() {
  return getContent("products");
}

export async function getReviewsContent() {
  return getContent("reviews");
}

export async function getProjectsContent() {
  return getContent("projects");
}
