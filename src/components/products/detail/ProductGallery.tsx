"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/utils/cn";
import type { Product } from "@/lib/products";

type ProductGalleryProps = {
  gallery: Product["detail"]["gallery"];
  productName: string;
};

export function ProductGallery({ gallery, productName }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = gallery[activeIndex] ?? gallery[0];

  if (!activeImage) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="card-radius relative aspect-square w-full overflow-hidden border border-secondary-fixed-dim bg-surface-variant">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </div>

      {gallery.length > 1 ? (
        <div className="grid grid-cols-4 gap-4">
          {gallery.map((image, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={`${image.src}-${index}`}
                type="button"
                aria-label={`View ${productName} image ${index + 1}`}
                aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "card-radius relative aspect-square overflow-hidden transition-opacity hover:opacity-100",
                  isActive
                    ? "border-2 border-tertiary opacity-100"
                    : "border border-secondary-fixed-dim opacity-70",
                )}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
