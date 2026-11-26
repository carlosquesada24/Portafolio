import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col items-start justify-center gap-5 px-6 py-12 sm:px-10">
      <p className="text-sm font-semibold uppercase tracking-[0.16em]">Error 404</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
        No encontramos este caso de estudio
      </h1>
      <p className="max-w-xl leading-relaxed">
        El proyecto que buscas no está disponible.
      </p>
      <Link className="underline underline-offset-4" href="/">
        Volver al portafolio
      </Link>
    </main>
  );
}
