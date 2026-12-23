import type { ProjectBlock, SlideType } from "@/data/projects";
import type { SlideLayout } from "@/lib/slide-layouts";
import { text } from "@/lib/typography";
import ProjectImage from "./project-image";

type SlideBlockProps = {
  block: ProjectBlock;
  layout: SlideLayout;
  slideTitle: string;
  type?: SlideType;
};

export function SlideBlock({ block, layout, slideTitle, type }: SlideBlockProps) {
  return (
    <div className={layout.block}>
      {block.heading && (
        <h3 className={`break-words ${text.h3}`}>{block.heading}</h3>
      )}
      {block.text && (
        <p className={`break-words dark:text-[#c7c7c7] ${text[layout.blockText]}`}>{block.text}</p>
      )}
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
        {block.image && (
          <ProjectImage
            alt={block.heading ?? slideTitle}
            src={block.image}
            type={type}
          />
        )}
      </div>
    </div>
  );
}
