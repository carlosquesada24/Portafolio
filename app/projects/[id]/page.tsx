import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import portfolioProjects from "@/data";
import ProjectImage from "./project-image";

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
    <main className="min-h-screen overflow-hidden">
      <div className="mx-auto w-full max-w-7xl px-6 pb-24 sm:px-10 lg:px-16">
        <Link
          className="inline-flex py-5 text-sm font-semibold underline decoration-[#858174] underline-offset-4 transition-colors hover:text-[#777365] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#777365] motion-reduce:transition-none sm:py-7"
          href="/"
        >
          Volver al portafolio
        </Link>

        <article className="project-detail-enter min-w-0">
          <header className="flex flex-col gap-7 pb-20 pt-12 sm:gap-9 sm:pb-28 sm:pt-20 md:items-center md:text-center lg:pb-36">
            {/* <p className="text-xs font-semibold uppercase  text-[#6d6a60] sm:text-sm">
              {project.category}
            </p> */}
            <h1 className="max-w-6xl break-words text-[clamp(3.5rem,11vw,8.5rem)] font-bold leading-[0.94] tracking-[-0.065em] md:mx-auto">
              {project.title}
            </h1>
            <p className="  text-xl leading-snug tracking-[-0.025em] sm:text-2xl lg:text-3xl">
              {project.description}
            </p>
          </header>

          <section
            aria-labelledby="project-overview"
            className=" py-8 sm:py-10 w-full"
          >
            {/* <h2
              className="mb-7 text-2xl font-semibold tracking-tight sm:mb-9 sm:text-3xl"
              id="project-overview"
            >
              Información general
            </h2> */}
        
            <dl className="grid min-w-0 grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {project.client && (
                <div className="min-w-0 md:text-center">
                  <dt className="mb-2 text-xs font-semibold uppercase  text-[#777365]">
                    Cliente
                  </dt>
                  <dd className="break-words text-lg sm:text-xl">
                    {project.client}
                  </dd>
                </div>
              )}
              <div className="min-w-0 md:text-center">
                <dt className="mb-2 text-xs font-semibold uppercase text-[#777365]">
                  Categoría
                </dt>
                <dd className="break-words text-lg sm:text-xl">
                  {project.category}
                </dd>
              </div>
              <div className="min-w-0 md:text-center">
                <dt className="mb-2 text-xs font-semibold uppercase text-[#777365]">
                  Tipo de proyecto
                </dt>
                <dd className="break-words text-lg sm:text-xl">
                  {project.projectType}
                </dd>
              </div>
            </dl>
          </section>

          {project.slides.length > 0 ? (
            <div className="flex flex-col gap-24 pt-20 w-full sm:gap-32 sm:pt-28">
              {project.slides.map((section, index) => (
                <section
                  aria-labelledby={`project-section-${index}`}
                  className="grid min-w-0 gap-8"
                  key={`${section.title}-${index}`}
                >
                  <div className="min-w-0 md:text-center">
                    {section.subtitle && (
                      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#858585] dark:text-[#b5b5b5] sm:text-sm">
                        {section.subtitle}
                      </p>
                    )}
                    <h2
                      className="break-words text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl"
                      id={`project-section-${index}`}
                    >
                      {section.title}
                    </h2>
                  </div>

                  <div
                    className={
                      section.type === "flow"
                        ? "grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-6"
                        : "grid min-w-0 gap-12 sm:gap-16"
                    }
                  >
                    {section.blocks.map((block, blockIndex) => (
                      <div
                        className={
                          section.type === "flow"
                            ? "flex min-w-0 flex-col gap-4 rounded-2xl p-5 sm:p-6 md:items-center md:text-center"
                            : "flex min-w-0 flex-col gap-4 md:items-center md:text-center"
                        }
                        key={blockIndex}
                      >
                        {block.heading && (
                          <h3 className=" break-words text-xl font-semibold tracking-tight sm:text-2xl">
                            {block.heading}
                          </h3>
                        )}
                        {block.text && (
                          <p className=" break-words text-base leading-relaxed sm:text-lg">
                            {block.text}
                          </p>
                        )}
                       <div className="grid flex-col-1 md:flex-col-1 gap-4">
                         {block.items && block.items.length > 0 && (
                          <ul className="flex flex-col gap-3 pl-5 text-base leading-relaxed marker:text-[#999485] sm:text-lg md:mx-auto md:w-fit md:text-center">
                            {block.items.map((item) => (
                              <li className="break-words list-disc md:list-disc list-inside pl-1" key={item}>
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                        {block.image && (
                          <ProjectImage
                            alt={block.heading ?? section.title}
                            src={block.image}
                            type={section.type}
                          />
                        )}  
                       </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <p className="  py-16 text-lg leading-relaxed text-[#55534c] sm:py-24 sm:text-xl md:text-center">
              La información disponible para este caso se presenta en el resumen
              general.
            </p>
          )}
        </article>

        <nav
          aria-label="Navegación entre casos de estudio"
          className="mt-20 flex min-h-24 items-center justify-between gap-6 border-t border-[#c9c5b8] pt-8 sm:mt-28"
        >
          {previousProject ? (
            <Link
              className="group flex max-w-[45%] flex-col gap-2 text-left transition-colors hover:text-[#777365] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#777365] motion-reduce:transition-none"
              href={`/projects/${previousProject.id}`}
            >
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777365]">
                ← Caso anterior
              </span>
              <span className="break-words text-base font-semibold sm:text-lg">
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
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777365]">
                Siguiente caso →
              </span>
              <span className="break-words text-base font-semibold sm:text-lg">
                {nextProject.title}
              </span>
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
