"use client";

import { useMemo, useState } from "react";
import type { ProjectsContent } from "@/lib/content";
import { filterProjects, type Project, type ProjectCategory } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectFilters } from "./ProjectFilters";
import { ProjectGalleryModal } from "./ProjectGalleryModal";

type ProjectsGalleryProps = {
  filters: ProjectsContent["filters"];
  projects: ProjectsContent["projects"];
};

export function ProjectsGallery({ filters, projects }: ProjectsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const visibleProjects = useMemo(
    () => filterProjects(projects, activeFilter),
    [projects, activeFilter],
  );

  return (
    <>
      <section className="relative z-10 mx-auto max-w-container-max px-margin-mobile pb-section-padding md:px-margin-desktop">
        <ProjectFilters
          filters={filters}
          activeFilter={activeFilter}
          onFilterChange={(filterId) => setActiveFilter(filterId as ProjectCategory)}
        />

        {visibleProjects.length === 0 ? (
          <p className="font-body-lg text-body-lg text-on-surface-variant text-center">
            No projects found in this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpen={setSelectedProject}
              />
            ))}
          </div>
        )}
      </section>

      <ProjectGalleryModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
