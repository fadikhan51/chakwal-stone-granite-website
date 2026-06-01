import type { ProjectsContent } from "@/lib/content";

export type ProjectImage = {
  src: string;
  alt: string;
};

export type Project = ProjectsContent["projects"][number];
export type ProjectFilter = ProjectsContent["filters"][number];
export type ProjectCategory = Project["category"] | "all";

export type ProjectLayoutConfig = {
  colSpan: string;
  aspect: string;
  margin: string;
  titleClass: string;
  showHoverGradient: boolean;
};

/**
 * Repeating 4-card pattern that mirrors the original portfolio grid.
 * Layout is assigned by position in the visible list — no manual layout field needed in JSON.
 */
const layoutPattern: ProjectLayoutConfig[] = [
  {
    colSpan: "md:col-span-8",
    aspect: "aspect-[4/3]",
    margin: "",
    titleClass: "font-headline-md text-headline-md",
    showHoverGradient: true,
  },
  {
    colSpan: "md:col-span-4",
    aspect: "aspect-[3/4]",
    margin: "mt-12 md:mt-0",
    titleClass: "font-headline-sm text-headline-sm",
    showHoverGradient: false,
  },
  {
    colSpan: "md:col-span-6",
    aspect: "aspect-square",
    margin: "mt-12 md:mt-24",
    titleClass: "font-headline-md text-headline-md",
    showHoverGradient: false,
  },
  {
    colSpan: "md:col-span-6",
    aspect: "aspect-[4/3]",
    margin: "mt-12",
    titleClass: "font-headline-md text-headline-md",
    showHoverGradient: false,
  },
];

export function getProjectLayout(index: number): ProjectLayoutConfig {
  return layoutPattern[index % layoutPattern.length];
}

export function getProjectPrimaryImage(project: Project): ProjectImage {
  return project.images.primary;
}

/** Returns primary image followed by any secondary gallery images. */
export function getProjectGalleryImages(project: Project): ProjectImage[] {
  return [project.images.primary, ...(project.images.secondary ?? [])];
}

export function filterProjects(
  projects: Project[],
  activeFilter: ProjectCategory,
): Project[] {
  if (activeFilter === "all") {
    return projects;
  }

  return projects.filter((project) => project.category === activeFilter);
}
