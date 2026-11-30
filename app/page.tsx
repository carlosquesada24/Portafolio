import portfolioProjects from "@/data";
import Image from "next/image";
import Link from "next/link";

export default function Home() {



  return (
    <div className="">


      <div className="flex flex-col gap-24">
        <section>
        <h1 className="text-[72px] font-bold">Carlos Quesada</h1>
        <p className="text-[48px]">
          Portafolio web
        </p>
      </section>

      {/* <section>
        <h2 className="text-[48px] font-bold">Casos de estudio</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolioProjects.map((project) => (
            <div key={project.id} className="border p-4 rounded-lg">
              <Image
                src={project.thumbnailURL}
                alt={project.title}
                width={400}
                height={300}
                // fill ue}
                className="mb-4 rounded-lg object-fill"
              />
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-gray-600">{project.client}</p>
              <p>{project.description}</p>
              <p className="text-sm text-gray-500">{project.category}</p>
              <p className="text-sm text-gray-500">{project.projectType}</p>
            </div>
          ))}
        </div>
      </section> */}

      <section>
        <h2 className="text-[48px] font-bold">Casos de estudio</h2>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {portfolioProjects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} className="">
              <h3 className="text-[30px] font-semibold mb-4">{project.title}</h3>
              
              <img
                src={project.thumbnailURL}
                alt={project.title}
                // width={400}
                // height={300}
                // fill ue}
                className="mb-4 rounded-lg object-fill"
              />
              
              
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-[48px] font-bold">Contacto</h2>
        <p>Correo: <a href="mailto:carlos.quesada@example.com">carlos.quesada@example.com</a></p>
        <p>Teléfono: <a href="tel:+50684878116">+506 8487-8116</a></p>
      </section>
      </div>
    </div>
  );
}
