import type { ProjectBlock, SlideType } from "@/data/projects";
import type { SlideLayout } from "@/lib/slide-layouts";
import { text } from "@/lib/typography";
import ProjectImage from "./project-image";
import ProjectImageCarousel from "./project-image-carousel";

type SlideBlockProps = {
  block: ProjectBlock;
  layout: SlideLayout;
  slideTitle: string;
  type?: SlideType;
};

export function SlideBlock({ block, layout, slideTitle, type }: SlideBlockProps) {
  const paragraphs = block.paragraphList.filter(
    (paragraph) => paragraph.trim() !== "",
  );
  const images = block.images.filter((src) => src.trim() !== "");

  return (
    <div className={layout.block}>
      {block.heading && (
        <h3 className={`break-words ${text.h3}`}>{block.heading}</h3>
      )}
      {paragraphs.map((paragraph, paragraphIndex) => (
        <p
          key={paragraphIndex}
          className={`break-words dark:text-[#c7c7c7] ${text[layout.blockText]}`}
        >
          {paragraph}
        </p>
      ))}
      <div className="grid flex-col-1 md:flex-col-1 gap-4">
        {block.items && block.items.length > 0 && (
          <ul
            className={`mx-auto  flex w-fit flex-col gap-3 text-start marker:text-[#999485] ${text.body}`}
          >
            {block.items.map((item) => (
              <li className="break-words list-disc list-inside pl-1" key={item}>
                {item}
              </li>
            ))}
          </ul>
        )}
        {images.length === 1 && (
          <ProjectImage
            alt={block.heading ?? slideTitle}
            src={images[0]}
            type={type}
          />
        )}
        {images.length > 1 && (
          <ProjectImageCarousel
            images={images}
            alt={block.heading ?? slideTitle}
            type={type}
          />
        )}
      </div>
    </div>
  );
}
