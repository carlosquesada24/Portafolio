"use client";

import { useState } from "react";
import type { SlideType } from "@/data/projects";
import ProjectImage from "./project-image";

type ProjectImageCarouselProps = {
  images: string[];
  alt: string;
  type?: SlideType;
};

export default function ProjectImageCarousel({
  images,
  alt,
  type,
}: ProjectImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = images.length;
  const activeIndex = currentIndex % total;

  const goPrevious = () => {
    setCurrentIndex((index) => (index - 1 + total) % total);
  };

  const goNext = () => {
    setCurrentIndex((index) => (index + 1) % total);
  };

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-3">
      <div className="w-full min-w-0">
        <ProjectImage
          alt={`${alt} (${activeIndex + 1} / ${total})`}
          src={images[activeIndex]}
          type={type}
        />
      </div>
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Imagen anterior"
          onClick={goPrevious}
          className="cursor-pointer rounded-lg border border-[#999485] px-3 py-1 text-sm text-[#55534c] transition-colors hover:bg-[#999485]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55534c] dark:text-[#c7c7c7] dark:focus-visible:outline-[#c7c7c7]"
        >
          Anterior
        </button>
        <span
          aria-live="polite"
          className="min-w-12 text-center text-sm tabular-nums text-[#55534c] dark:text-[#c7c7c7]"
        >
          {activeIndex + 1} / {total}
        </span>
        <button
          type="button"
          aria-label="Imagen siguiente"
          onClick={goNext}
          className="cursor-pointer rounded-lg border border-[#999485] px-3 py-1 text-sm text-[#55534c] transition-colors hover:bg-[#999485]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55534c] dark:text-[#c7c7c7] dark:focus-visible:outline-[#c7c7c7]"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
