import type { ReviewsContent } from "@/lib/content";

export type Testimonial = ReviewsContent["testimonials"][number];
export type TestimonialRating = 4 | 5;

/**
 * Testimonial content shape (reviews.json → testimonials[]):
 * - id: unique string
 * - rating: 4 or 5
 * - quote, author, role: required text
 * - featured: optional — highlight card styling (default false)
 * - quoteSize: optional — "lg" | "md" (default "md")
 * - image: optional — { src, alt } — shown when src is provided
 */
export function normalizeRating(rating: number): TestimonialRating {
  return rating >= 5 ? 5 : 4;
}

export function renderStarIcons(rating: TestimonialRating): boolean[] {
  return Array.from({ length: 5 }, (_, index) => index < rating);
}

export function hasTestimonialImage(
  testimonial: Testimonial,
): testimonial is Testimonial & { image: { src: string; alt: string } } {
  return Boolean(testimonial.image?.src);
}
