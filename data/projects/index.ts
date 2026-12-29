import type { PortfolioProject } from "./types";
import musoc from "./musoc";
import adiBaidambu from "./adi-baidambu";
import comprasInternacionales from "./compras-internacionales";
import cpnInventarios from "./cpn-inventarios";
import clientsPortalJobHunting from "./clients-portal-job-hunting";
import migrationToWebInsuranceAgency from "./migration-to-web-insurance-agency";


export type {
  PortfolioProject,
  ProjectBlock,
  ProjectSlide,
  SlideType,
} from "./types";

const portfolioProjects: PortfolioProject[] = [
  musoc,
  adiBaidambu,
  comprasInternacionales,
  cpnInventarios,
  clientsPortalJobHunting,
  migrationToWebInsuranceAgency
];

export default portfolioProjects;

// Proyecto comentado (no activo):
  // {
  //   id: 4,
  //   title: "Portal de clientes para procesos de búsqueda laboral",
  //   client: "Human Capital and Advice",
  //   description:
  //     "Una propuesta de portal para que cada cliente consulte el avance de su proceso de Job Hunting, sus oportunidades y las próximas tareas.",
  //   category: "Software web, portal de clientes",
  //   projectType: "Proyecto en progreso",
  //   thumbnailURL: "/thumbnail-proyecto-4.png",
  //   slides: [
  //     {
  //       title: "Información clara para cada proceso",
  //       subtitle: "El contexto",
  //       blocks: [
  //         {
  //           text: "Human Capital and Advice acompaña a personas en su búsqueda laboral. La documentación describe información de seguimiento gestionada internamente en hojas de cálculo y distribuida entre distintas plataformas; el reto planteado es mostrar a cada cliente, de forma sencilla, la información relevante de su propio proceso.",
  //         },
  //         {
  //           heading: "El objetivo",
  //           text: "Dar visibilidad al estado actual y a la evolución del proceso de Job Hunting, usando la información recopilada por el equipo interno y sin exponer datos internos o sensibles.",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Un portal enfocado en el avance del cliente",
  //       subtitle: "La propuesta",
  //       blocks: [
  //         {
  //           text: "La propuesta organiza la experiencia del cliente alrededor de la información necesaria para entender su proceso y dar seguimiento a las próximas acciones.",
  //           items: [
  //             "Consultar la fase actual y el avance general del proceso.",
  //             "Revisar oportunidades laborales y postulaciones en curso.",
  //             "Ver próximas entrevistas, sesiones y tareas de coaching.",
  //             "Acceder a documentos relacionados con su proceso.",
  //           ],
  //         },
  //         {
  //           heading: "Un espacio para el equipo HCA",
  //           text: "La documentación también plantea un espacio interno para gestionar clientes, registrar acciones y dar seguimiento a procesos y tareas. Las notas internas y otra información de uso exclusivo del equipo se mantienen fuera de la vista del cliente.",
  //         },
  //       ],
  //     },
  //     {
  //       title: "Un proyecto todavía en desarrollo",
  //       subtitle: "Estado del proyecto",
  //       blocks: [
  //         {
  //           text: "La documentación disponible registra el proyecto en progreso, en la fase de planificación inicial y con la propuesta enviada. También registra mockups simples para algunas vistas del portal de clientes y del equipo HCA.",
  //         },
  //         {
  //           text: "Como el proyecto continúa en curso, este caso presenta el problema y la dirección propuesta sin atribuir resultados finales ni funcionalidades ya desplegadas.",
  //         },
  //       ],
  //     },
  //   ],
  // },
