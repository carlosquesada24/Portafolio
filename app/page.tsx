import portfolioProjects from "@/data/projects";
import { emailCtaContent } from "@/data/cta";
import { EmailCta } from "@/components/email-cta";
import { text } from "@/lib/typography";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 sm:w-[526px] lg:w-[726px] mx-auto">
      <section className={text.mainBanner.banner}>
        <h1 className={text.mainBanner.bannerTitle}>
          Más ganancia en su negocio
          
        </h1>
        <h2 className={text.mainBanner.bannerSubtitle}>
         Tomando mejores decisiones basadas en datos claros y REALES
          
        </h2>
        <p className="mb-8 text-[24px]">
          
          Al reemplazar su Excel complicado por un software simple de entender y de usar
        </p>
        <p className="mb-8">Sin gestionar fórmulas complejas en hojas de cálculo, sin aprender a programar, sin dolores de cabeza</p>
        <p className="mb-8">Le comparto estos casos de estudio</p>
      </section>

      <section className="flex items-center justify-center flex-col text-center">
        <h2 className={`${text.sections.title} mb-8`}>
          Casos de estudio
        </h2>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-2 text-start">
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
              <p className={text.projectsCard.category}>{project.industry}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="flex items-center justify-center flex-col gap-4 pb-8">
        <h2 className={text.sections.title}>Contacto</h2>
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
        <figure className="flex flex-col items-center gap-3">
          <div className="overflow-hidden rounded-2xl border border-[#302F2C]/10 bg-white p-2 shadow-sm dark:border-[#EFEDE3]/20">
            <img
              src="/qr-main.svg"
              alt="Código QR para abrir el portafolio de Carlos Quesada en https://https://www.carlosquesadasistemas.com/"
              width={176}
              height={176}
              loading="lazy"
              decoding="async"
              className="block h-40 w-40 sm:h-44 sm:w-44"
            />
          </div>
          <figcaption className="text-center text-sm leading-relaxed text-[#55534c] dark:text-[#c7c7c7]">
            Para que lo compartas con alguien más
          </figcaption>
        </figure>
      </section>

      <div className="pb-4 sm:pb-8">
        <EmailCta {...emailCtaContent} />
      </div>
    </div>
  );
}
