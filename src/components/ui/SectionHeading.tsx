type SectionHeadingProps = {
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ title, description, className }: SectionHeadingProps) {
  return (
    <div className={className ?? "text-center mb-16"}>
      <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">{title}</h2>
      {description ? (
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          {description}
        </p>
      ) : null}
    </div>
  );
}
