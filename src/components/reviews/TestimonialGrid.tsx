import type { Testimonial } from "@/lib/reviews";
import { TestimonialCard } from "./TestimonialCard";

type TestimonialGridProps = {
  testimonials: Testimonial[];
};

export function TestimonialGrid({ testimonials }: TestimonialGridProps) {
  return (
    <main className="mx-auto max-w-container-max px-margin-mobile pb-section-padding md:px-margin-desktop">
      <div className="masonry-grid">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
      </div>
    </main>
  );
}
