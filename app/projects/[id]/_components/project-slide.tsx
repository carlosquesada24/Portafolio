import type { ProjectSlide as ProjectSlideData } from "@/data/projects";
import { slideLayouts } from "@/lib/slide-layouts";
import { text } from "@/lib/typography";
import { SlideBlock } from "./slide-block";

type ProjectSlideProps = {
  slide: ProjectSlideData;
  index: number;
};

export function ProjectSlide({ slide, index }: ProjectSlideProps) {
  const layout = slideLayouts[slide.type ?? "content"];
  console.log({layout})
  return (
    <section
      aria-labelledby={`project-section-${index}`}
      className="grid min-w-0 gap-8 " //w-[500px]
    >
      <div className="min-w-0 text-center">
        {slide.subtitle && (
          <p className={`mb-3 ${text.eyebrow}`}>{slide.subtitle}</p>
        )}
        <h2
          className={`break-words ${text.h2}`}
          id={`project-section-${index}`}
        >
          {slide.title}
        </h2>
      </div>
      <div className={layout.grid}>
        {slide.blocks.map((block, blockIndex) => (
          <SlideBlock
            key={blockIndex}
            block={block}
            layout={layout}
            slideTitle={slide.title}
            type={slide.type}
          />
        ))}
      </div>
    </section>
  );
}
