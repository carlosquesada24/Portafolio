import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import portfolioProjects from "@/data/projects";
import { emailCtaContent } from "@/data/cta";
import { EmailCta } from "@/components/email-cta";
import { text } from "@/lib/typography";
import { ProjectHeader } from "./_components/project-header";
import { ProjectMeta } from "./_components/project-meta";
import { ProjectSlide } from "./_components/project-slide";
import { ProjectNav } from "./_components/project-nav";

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ id: String(project.id) }));
}

export default function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen px-6 py-12 sm:px-10">
          <p className="mx-auto w-full max-w-6xl" role="status">
            Cargando caso de estudio…
          </p>
        </main>
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

async function ProjectDetailContent({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = portfolioProjects.find((item) => String(item.id) === id);

  if (!project) {
    notFound();
  }

  const projectIndex = portfolioProjects.findIndex(
    (item) => item.id === project.id,
  );
  const previousProject = portfolioProjects[projectIndex - 1];
  const nextProject = portfolioProjects[projectIndex + 1];

  return (
    <main className="min-h-screen overflow-hidden text-pretty">
      <div className="mx-auto w-full sm:w-[526px] lg:w-[726px] pb-24">
        <Link
          className="inline-flex py-5 text-sm font-semibold underline decoration-[#858174] underline-offset-4 transition-colors hover:text-[#777365] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#777365] motion-reduce:transition-none sm:py-7"
          href="/"
        >
          Volver al inicio
        </Link>

        <article className="project-detail-enter min-w-0">
          <ProjectHeader
            title={project.title}
            description={project.description}
          />

          <ProjectMeta
            client={project.client}
            category={project.category}
            projectType={project.projectType}
          />

          {project.slides.length > 0 ? (
            <div className="flex flex-col items-center gap-24 pt-20 w-full sm:gap-32">
              {project.slides.map((section, index) => (
                <ProjectSlide
                  key={`${section.title}-${index}`}
                  slide={section}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <p className={`py-16 text-center sm:py-24 ${text.empty}`}>
              La información disponible para este caso se presenta en el resumen
              general.
            </p>
          )}
        </article>

        <ProjectNav
          previousProject={previousProject}
          nextProject={nextProject}
        />

        <div className="mt-16 sm:mt-24">
          <EmailCta {...emailCtaContent} />
        </div>
      </div>
    </main>
  );
}
