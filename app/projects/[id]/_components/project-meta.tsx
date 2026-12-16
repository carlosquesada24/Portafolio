import { text } from "@/lib/typography";

type ProjectMetaProps = {
  client: string | null;
  category: string;
  projectType: string;
};

export function ProjectMeta({ client, category, projectType }: ProjectMetaProps) {
  return (
    <section aria-labelledby="project-overview" className=" py-8 sm:py-10 w-full">
      {/* <h2
        className="mb-7 text-2xl font-semibold tracking-tight sm:mb-9 sm:text-3xl"
        id="project-overview"
      >
        Información general
      </h2> */}

      <dl className="grid min-w-0 grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {client && (
          <div className="min-w-0 text-center">
            <dt className={`mb-2 ${text.label}`}>Cliente</dt>
            <dd className={`break-words ${text.metaValue}`}>{client}</dd>
          </div>
        )}
        <div className="min-w-0 text-center">
          <dt className={`mb-2 ${text.label}`}>Categoría</dt>
          <dd className={`break-words ${text.metaValue}`}>{category}</dd>
        </div>
        <div className="min-w-0 text-center">
          <dt className={`mb-2 ${text.label}`}>Tipo de proyecto</dt>
          <dd className={`break-words ${text.metaValue}`}>{projectType}</dd>
        </div>
      </dl>
    </section>
  );
}
