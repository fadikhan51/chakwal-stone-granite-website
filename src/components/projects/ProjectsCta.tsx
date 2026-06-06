import { ContactLink } from "@/components/ui";
import type { ProjectsContent } from "@/lib/content";

type ProjectsCtaProps = {
  cta: ProjectsContent["cta"];
};

export function ProjectsCta({ cta }: ProjectsCtaProps) {
  return (
    <section className="relative z-10 mx-auto max-w-container-max px-margin-mobile pb-section-padding md:px-margin-desktop">
      <div className="project-card-border flex flex-col items-center rounded-[24px] border bg-surface-container-low p-12 text-center md:p-24">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6 max-w-2xl">
          {cta.title}
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-xl">
          {cta.description}
        </p>
        <ContactLink
          href={cta.buttonHref}
          className="font-label-md uppercase tracking-wider rounded bg-tertiary px-8 py-4 text-on-tertiary shadow-[0_8px_24px_rgba(31,29,26,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-on-tertiary-fixed-variant"
        >
          {cta.buttonLabel}
        </ContactLink>
      </div>
    </section>
  );
}
