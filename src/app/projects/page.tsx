import { ProjectsCta, ProjectsGallery, ProjectsPageHeader } from "@/components/projects";
import { getProjectsContent } from "@/lib/content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getProjectsContent();

  return {
    title: content.meta.title,
    description: content.meta.description,
  };
}

export default async function ProjectsPage() {
  const content = await getProjectsContent();

  return (
    <div className="relative w-full overflow-x-hidden bg-surface text-on-surface">
      <div aria-hidden="true" className="projects-texture-overlay absolute inset-0 z-0" />

      <ProjectsPageHeader header={content.header} />
      <ProjectsGallery filters={content.filters} projects={content.projects} />
      <ProjectsCta cta={content.cta} />
    </div>
  );
}
