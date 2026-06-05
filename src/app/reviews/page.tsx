import { ReviewsCta, ReviewsPageHeader, TestimonialGrid } from "@/components/reviews";
import { getReviewsContent } from "@/lib/content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getReviewsContent();

  return {
    title: content.meta.title,
    description: content.meta.description,
  };
}

export default async function ReviewsPage() {
  const content = await getReviewsContent();

  return (
    <div className="relative bg-background text-on-background">
      <div aria-hidden="true" className="stone-texture-overlay fixed inset-0 -z-10" />

      <ReviewsPageHeader header={content.header} />
      <TestimonialGrid testimonials={content.testimonials} />
      <ReviewsCta cta={content.cta} />
    </div>
  );
}
