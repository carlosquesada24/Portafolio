import portfolioProjects from "@/data/projects";
import { text } from "@/lib/typography";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-24">
      <section className="flex items-center justify-center flex-col text-center" style={{ height: "80vh" }}>
        <h1 className={text.mainBanner.bannerTitle}>
          De caos a claridad en su negocio
        </h1>
        <h2 className={text.mainBanner.bannerSubtitle}>
          Al reemplazar su Excel complicado por un software simple
        </h2>
        <p className="mb-8">
          Sin fórmulas, sin aprender a programar, sin dolores de cabeza
        </p>
        <p className="mb-8">Carlos Quesada</p>
      </section>

      <section className="flex items-center justify-center flex-col text-center">
        <h2 className="text-[48px] font-bold mb-8 leading-none">
          Casos de estudio
        </h2>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {portfolioProjects.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="hover:text-[#777365]  transition-colors duration-300"
            >
              <img
                src={project.thumbnailURL}
                alt={project.title}
                // width={400}
                // height={300}
                // fill ue}
                className="hover:brightness-70 duration-300 mb-4 rounded-[12px] object-fill "
              />
              <h3 className={text.projectsCard.title}>{project.title}</h3>
              <p className={text.projectsCard.description}>{project.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex items-center justify-center flex-col gap-4" style={{ height: "50vh" }}>
        <h2 className="text-[48px] font-bold">Contacto</h2>
        <p>
          Correo:{" "}
          <a href="mailto:carlos.quesada.jobs@gmail.com">
            carlos.quesada.jobs@gmail.com
          </a>
        </p>
       
        <a 
          href="https://wa.me/50684878116" 
          className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          Enviar mensaje por WhatsApp
        </a>
      </section>
    </div>
  );
}
