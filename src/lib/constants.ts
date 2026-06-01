export const ROUTES = {
  home: "/",
  products: "/products",
  projects: "/projects",
  reviews: "/reviews",
} as const;

export type RouteKey = keyof typeof ROUTES;

export const SECTION_IDS = {
  about: "about",
  products: "products",
  contact: "contact",
} as const;
