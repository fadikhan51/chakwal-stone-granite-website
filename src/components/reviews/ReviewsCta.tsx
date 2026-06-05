import { ContactLink } from "@/components/ui";
import type { ReviewsContent } from "@/lib/content";

type ReviewsCtaProps = {
  cta: ReviewsContent["cta"];
};

export function ReviewsCta({ cta }: ReviewsCtaProps) {
  return (
    <section className="border-t border-outline-variant/30 bg-surface-container px-margin-mobile py-section-padding md:px-margin-desktop">
      <div className="mx-auto max-w-container-max text-center">
        <h2 className="font-display-lg text-headline-lg text-on-surface mb-6">{cta.title}</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mx-auto mb-8 max-w-xl">
          {cta.description}
        </p>
        <ContactLink
          href={cta.buttonHref}
          className="font-label-md text-label-md inline-block rounded-lg bg-tertiary px-8 py-3 text-on-tertiary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-tertiary/90"
        >
          {cta.buttonLabel}
        </ContactLink>
      </div>
    </section>
  );
}
