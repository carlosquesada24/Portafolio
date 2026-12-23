import { text } from "@/lib/typography";

type ProjectHeaderProps = {
  title: string;
  description: string;
};

export function ProjectHeader({ title, description }: ProjectHeaderProps) {
  return (
    <header className="flex flex-col items-center gap-7 pt-12 text-center sm:gap-9 sm:pt-20 ">
      {/* <p className="text-xs font-semibold uppercase  text-[#6d6a60] sm:text-sm">
        {project.category}
      </p> */}
      <h1 className={`${text.projectDetails.mainTitle}`}>
        {title}
      </h1>
      <p className={text.projectDetails.subtitle}>{description}</p>
    </header>
  );
}
