import Image from "next/image";
import { StarRating } from "./StarRating";
import type { Testimonial } from "@/lib/reviews";
import { hasTestimonialImage } from "@/lib/reviews";
import { cn } from "@/utils/cn";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

const quoteSizeStyles = {
  lg: "font-body-lg text-body-lg text-on-surface leading-relaxed",
  md: "font-body-md text-body-md text-on-surface leading-relaxed",
} as const;

function getQuoteClassName(testimonial: Testimonial) {
  if (testimonial.featured) {
    return "font-headline-sm text-headline-sm leading-snug";
  }

  const size = (testimonial.quoteSize ?? "md") as keyof typeof quoteSizeStyles;
  return quoteSizeStyles[size];
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const image = hasTestimonialImage(testimonial) ? testimonial.image : null;

  if (testimonial.featured) {
    return (
      <article className="masonry-item rounded-2xl border border-tertiary-fixed-dim bg-tertiary-container p-8 text-on-tertiary-container transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(31,29,26,0.04)]">
        {image ? (
          <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ) : null}

        <StarRating rating={testimonial.rating} className="opacity-90" starClassName="text-on-tertiary-container" />
        <p className={cn(getQuoteClassName(testimonial), "mb-6")}>&ldquo;{testimonial.quote}&rdquo;</p>
        <div className="mt-auto flex items-center border-t border-tertiary-fixed-dim pt-4">
          <div>
            <h4 className="font-label-md text-label-md">{testimonial.author}</h4>
            <p className="font-caption text-caption opacity-80">{testimonial.role}</p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group masonry-item relative overflow-hidden rounded-2xl border review-card-border bg-surface-container-lowest p-6 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(31,29,26,0.04)]">
      <div className="pointer-events-none absolute inset-0 bg-secondary-fixed/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="relative">
        {image ? (
          <div className="relative mb-6 h-48 w-full overflow-hidden rounded-xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          </div>
        ) : null}

        <StarRating rating={testimonial.rating} />
        <p className={cn(getQuoteClassName(testimonial), "mb-6")}>&ldquo;{testimonial.quote}&rdquo;</p>

        <div className="mt-auto flex items-center border-t review-card-border pt-4">
          <div>
            <h4 className="font-label-md text-label-md text-on-surface">{testimonial.author}</h4>
            <p className="font-caption text-caption text-on-surface-variant">{testimonial.role}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
