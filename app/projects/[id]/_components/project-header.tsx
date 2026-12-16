import { text } from "@/lib/typography";

type ProjectHeaderProps = {
  title: string;
  description: string;
};

export function ProjectHeader({ title, description }: ProjectHeaderProps) {
  return (
    <header className="flex flex-col items-center gap-7 pb-20 pt-12 text-center sm:gap-9 sm:pb-28 sm:pt-20 lg:pb-36">
      {/* <p className="text-xs font-semibold uppercase  text-[#6d6a60] sm:text-sm">
        {project.category}
      </p> */}
      <h1 className={`mx-auto max-w-6xl break-words ${text.display}`}>
        {title}
      </h1>
      <p className={text.lead}>{description}</p>
    </header>
  );
}
