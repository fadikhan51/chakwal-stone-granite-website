"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { MaterialIcon } from "@/components/ui";
import { getProjectGalleryImages, type Project } from "@/lib/projects";
import { cn } from "@/utils/cn";

type ProjectGalleryModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectGalleryModal({ project, onClose }: ProjectGalleryModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const images = project ? getProjectGalleryImages(project) : [];
  const activeImage = images[activeIndex] ?? images[0];
  const hasMultipleImages = images.length > 1;

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => (current === 0 ? images.length - 1 : current - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setActiveIndex((current) => (current === images.length - 1 ? 0 : current + 1));
  }, [images.length]);

  useEffect(() => {
    if (!project) {
      return;
    }

    setActiveIndex(0);
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "ArrowLeft" && hasMultipleImages) {
        goToPrevious();
      }

      if (event.key === "ArrowRight" && hasMultipleImages) {
        goToNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose, hasMultipleImages, goToPrevious, goToNext]);

  if (!project || !activeImage) {
    return null;
  }

  return (
    <div
      className="project-modal-backdrop fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 md:p-8"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="project-modal-panel relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-[24px] border project-card-border bg-surface shadow-2xl sm:max-h-[90dvh] sm:rounded-[24px]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-outline-variant/30 px-4 py-4 sm:px-6 md:px-8">
          <div className="min-w-0">
            <h2
              id="project-modal-title"
              className="font-headline-md text-headline-md text-on-surface truncate"
            >
              {project.title}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 flex items-center gap-2">
              <MaterialIcon name="location_on" className="text-[18px]" />
              {project.location}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="shrink-0 rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface"
          >
            <MaterialIcon name="close" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="relative h-[38vh] min-h-[200px] max-h-[360px] w-full shrink-0 bg-surface-container-low sm:h-[42vh] sm:max-h-[420px] md:max-h-[480px]">
            <Image
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 896px"
            />

            {hasMultipleImages ? (
              <>
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous image"
                  className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-on-surface/70 p-2 text-surface-bright transition-colors hover:bg-on-surface sm:left-4"
                >
                  <MaterialIcon name="chevron_left" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next image"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-on-surface/70 p-2 text-surface-bright transition-colors hover:bg-on-surface sm:right-4"
                >
                  <MaterialIcon name="chevron_right" />
                </button>
                <span className="font-caption absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-on-surface/70 px-3 py-1 text-surface-bright">
                  {activeIndex + 1} / {images.length}
                </span>
              </>
            ) : null}
          </div>

          {hasMultipleImages ? (
            <div className="shrink-0 border-t border-outline-variant/30 px-4 py-3 sm:px-6 md:px-8">
              <div className="flex gap-3 overflow-x-auto py-1">
                {images.map((image, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={`${image.src}-${index}`}
                      type="button"
                      aria-label={`View image ${index + 1}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveIndex(index)}
                      className={cn(
                        "relative h-14 w-14 shrink-0 overflow-hidden rounded-lg sm:h-16 sm:w-16 md:h-20 md:w-20",
                        isActive
                          ? "border-2 border-tertiary opacity-100"
                          : "border border-outline-variant/40 opacity-70 hover:opacity-100",
                      )}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className="shrink-0 border-t border-outline-variant/30 px-4 py-4 sm:px-6 sm:py-5 md:px-8">
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 pb-1">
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
        </div>
      </div>
    </div>
  );
}
