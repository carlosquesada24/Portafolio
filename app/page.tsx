import Image from "next/image";

export default function Home() {

  const portfolioProjects = [
  {
    id: 1,
    title: "Rediseño de compra de tiquetes en línea",
    client: "Musoc",
    description: "Selección de asientos clara y fácil (sobre todo desde el celular).",
    category: "Software web",
    projectType: "Propuesta conceptual (proyecto personal)",
  },
  {
    id: 2,
    title: "ADI Baidambú",
    client: "ADI Baidambú",
    description:
      "App web para finanzas claras y ubicación del bus en tiempo real para los vecinos de Baidambú.",
    category: "Software web",
    projectType: "Propuesta conceptual (proyecto personal)",
  },
  {
    id: 3,
    title: "Compras internacionales en un solo lugar",
    client: null,
    description:
      "Del chat al control de importaciones de máquinas estéticas asiáticas. Compras, pedidos y clientes desde el celular.",
    category: "Software web",
    projectType: "Propuesta conceptual (proyecto personal)",
  },
];
  
  return (
    <div className="">


      <div className="flex flex-col gap-24">
        <section>
        <h1 className="text-[72px] font-bold">Carlos Quesada</h1>
        <p className="text-[48px]">
          Portafolio web
        </p>
      </section>

      <section>
        <h2 className="text-[48px] font-bold">Casos de estudio</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {portfolioProjects.map((project) => (
            <div key={project.id} className="border p-4 rounded-lg">
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-gray-600">{project.client}</p>
              <p>{project.description}</p>
              <p className="text-sm text-gray-500">{project.category}</p>
              <p className="text-sm text-gray-500">{project.projectType}</p>
            </div>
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
