import type { ReviewsContent } from "@/lib/content";

type ReviewsPageHeaderProps = {
  header: ReviewsContent["header"];
};

export function ReviewsPageHeader({ header }: ReviewsPageHeaderProps) {
  return (
    <header className="mx-auto max-w-container-max px-margin-mobile pb-section-padding pt-32 text-center md:px-margin-desktop">
      <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-6">
        {header.titleLine1}
        <br />
        <span className="text-tertiary">{header.titleAccent}</span>
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant mx-auto max-w-2xl">
        {header.description}
      </p>
    </header>
  );
}
