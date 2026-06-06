import Image from "next/image";
import { MaterialIcon } from "@/components/ui";
import { getProjectLayout, getProjectPrimaryImage, type Project } from "@/lib/projects";
import { cn } from "@/utils/cn";

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const layout = getProjectLayout(index);
  const primaryImage = getProjectPrimaryImage(project);

  return (
    <article className={cn("group", layout.colSpan, layout.margin)}>
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="w-full cursor-pointer text-left"
        aria-label={`View gallery for ${project.title}`}
      >
        <div
          className={cn(
            "relative mb-6 overflow-hidden rounded-[24px] border project-card-border bg-surface-container-lowest transition-all duration-500 hover:shadow-[0_8px_24px_rgba(31,29,26,0.04)]",
            layout.aspect,
          )}
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {layout.showHoverGradient ? (
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          ) : null}
        </div>

        <div className="pl-4">
          <h3 className={cn(layout.titleClass, "text-on-surface mb-2")}>{project.title}</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-3 flex items-center gap-2">
            <MaterialIcon name="location_on" className="text-[18px]" />
            {project.location}
          </p>
          <p className="font-body-md text-body-md text-on-surface-variant mb-4 max-w-prose">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {project.stones.map((stone) => (
              <span
                key={stone}
                className="project-tag rounded-full border border-tertiary/30 px-3 py-1 text-tertiary"
              >
                {stone}
              </span>
            ))}
          </div>
        </div>
      </button>
    </article>
  );
}
