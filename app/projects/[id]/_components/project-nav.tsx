import Link from "next/link";
import type { PortfolioProject } from "@/data/projects";
import { text } from "@/lib/typography";

type ProjectNavProps = {
  previousProject?: PortfolioProject;
  nextProject?: PortfolioProject;
};

export function ProjectNav({ previousProject, nextProject }: ProjectNavProps) {
  return (
    <nav
      aria-label="Navegación entre casos de estudio"
      className="mt-20 flex min-h-24 items-center justify-between gap-6 border-t border-[#c9c5b8] pt-8 sm:mt-28"
    >
      {previousProject ? (
        <Link
          className="group flex max-w-[45%] flex-col gap-2 text-left transition-colors hover:text-[#777365] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#777365] motion-reduce:transition-none"
          href={`/projects/${previousProject.id}`}
        >
          <span className={text.navLabel}>← Caso anterior</span>
          <span className={`break-words ${text.navTitle}`}>
            {previousProject.title}
          </span>
        </Link>
      ) : (
        <span aria-hidden="true" />
      )}

      {nextProject && (
        <Link
          className="group ml-auto flex max-w-[45%] flex-col gap-2 text-right transition-colors hover:text-[#777365] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#777365] motion-reduce:transition-none"
          href={`/projects/${nextProject.id}`}
        >
          <span className={text.navLabel}>Siguiente caso →</span>
          <span className={`break-words ${text.navTitle}`}>
            {nextProject.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
