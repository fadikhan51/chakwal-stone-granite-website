import type { ProjectsContent } from "@/lib/content";

type ProjectsPageHeaderProps = {
  header: ProjectsContent["header"];
};

export function ProjectsPageHeader({ header }: ProjectsPageHeaderProps) {
  return (
    <section className="relative z-10 mx-auto flex max-w-container-max flex-col items-center px-margin-mobile pb-24 pt-24 text-center md:px-margin-desktop md:pb-section-padding md:pt-section-padding">
      <span className="font-label-md mb-6 uppercase tracking-widest text-tertiary">
        {header.eyebrow}
      </span>
      <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-8 max-w-4xl">
        {header.title}
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
        {header.description}
      </p>
    </section>
  );
}
