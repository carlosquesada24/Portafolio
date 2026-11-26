// Cada proyecto: datos de la tarjeta + slides para su página de detalle.
// Cada slide: { title, subtitle?, blocks: [] }
// Cada block (todos los campos son opcionales):
//   { heading, text, items: [], image }

interface ProjectBlock {
  heading?: string;
  text?: string;
  items?: string[];
  image?: string;
}

interface ProjectSlide {
  title: string;
  subtitle?: string;
  blocks: ProjectBlock[];
}

interface PortfolioProject {
  id: number;
  title: string;
  client: string | null;
  description: string;
  category: string;
  projectType: string;
  thumbnailURL: string;
  slides: ProjectSlide[];
}

const portfolioProjects: PortfolioProject[] = [
  {
    id: 1,
    title: "Rediseño de compra de tiquetes en línea",
    client: "Musoc",
    description:
      "Selección de asientos de bus clara y fácil (sobre todo desde el celular)",
    category: "Software web, rediseño",
    projectType: "Propuesta conceptual (proyecto personal)",
    thumbnailURL: "/thumbnail-proyecto-1.png",
    slides: [
      {
        title: "Antes",
        blocks: [
          {
            text: "La compra de tiquetes en línea del sitio web de Musoc funciona (a veces), pero el paso de seleccionar los asientos es confuso y es propenso a errores. Acá algunos problemas y puntos de mejora:",
            items: [
              "Los bloques de los asientos son muy pequeños y cuesta seleccionarlos desde el celular.",
              "No se distingue fácil qué asiento seleccionó el usuario y cuáles están ocupados.",
              "Se pueden seleccionar más asientos que la cantidad de tiquetes indicada previamente.",
              'Se pueden seleccionar asientos antes de elegir el horario y la fecha. Si luego ese asiento resulta ocupado, aparece como "seleccionado" y "ocupado" a la vez, y el error solo se detecta justo antes de pagar.',
              "La fecha del viaje se muestra en formato mes/día/año (09/23/2026), poco natural en Costa Rica.",
            ],
          },
          {
            heading: "Vista selección de asientos",
            text: "Smartphone",
            image: "/musoc/antes-smartphone.png",
          },
          {
            heading: "Vista selección de asientos",
            text: "PC laptop",
            image: "/musoc/antes-laptop.png",
          },
        ],
      },
      {
        title: "Solución",
        blocks: [
          {
            text: "Rediseñé el selector de asientos y el formulario de compra con estas mejoras:",
            items: [
              "Asientos más grandes, fáciles de tocar con el dedo en el celular.",
              "Colores claros para identificar el estado de selección de cada bloque: gris para disponible, verde para seleccionado y rojo para no disponible, con una leyenda visible arriba.",
              "Explicación simple de los colores por estado de selección",
              "Contador de asientos seleccionados, para no tener que buscar en el mapa del bus.",
              "Validación en orden: solo se pueden elegir asientos después de definir la fecha y el horario, lo que evita errores al final de la compra.",
              'Fecha en lenguaje natural, por ejemplo "Viernes 25 de septiembre, 2026", sin fechas pasadas habilitadas.',
            ],
          },
          {
            text: "Como beneficio, el cliente compra con menos dudas y menos errores, y la empresa reduce las ventas que fallan en el último paso.",
          },
          {
            heading: "Nueva vista - Selección de asientos",
            text: "Asiento “9” seleccionado. Teléfono celular",
            image: "/musoc/solucion-seleccion-asientos.png",
          },
          {
            heading: "Nueva vista - Formulario paso 2",
            text: "Asiento seleccionado. Teléfono celular",
            image: "/musoc/solucion-formulario-paso-2.png",
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "ADI Baidambú",
    client: "ADI Baidambú",
    description:
      "App web de transparencia comunal: finanzas claras y ubicación del bus en tiempo real para los vecinos de Baidambú.",
    category: "Software web",
    projectType: "Propuesta conceptual (proyecto personal)",
    thumbnailURL: "/thumbnail-proyecto-2.png",
    slides: [
      {
        title: "Una comunidad que quiere saber qué pasa con su dinero",
        subtitle: "ADI Baidambú",
        blocks: [
          {
            heading: "Junta directiva de la ADI",
            items: [
              "Aumentar la confianza frente al pueblo al comunicar la información sobre las finanzas y los proyectos de forma clara y transparente",
              "Ordenar la información de las mismas áreas al simplificar y sistematizar para que no sea doloroso la gestión y poder tomar mejores decisiones",
            ],
          },
          {
            heading: "Los vecinos de Baidambú",
            items: [
              "Facilitar la toma del bus para evitar llegar tarde o alistarse en carreras al tener claridad consultando desde el celular por dónde va el bus y cuándo llega.",
              "Tener claridad en qué se destina el dinero de la comunidad.",
            ],
          },
          {
            text: "Transparencia en las finanzas y en los proyectos, a la vista de todos.",
          },
        ],
      },
      {
        title: "Las apps del mercado no resuelven los problemas fácilmente",
        subtitle: "Adi CR",
        blocks: [
          {
            heading: "Fortalezas",
            items: [
              "Ya tiene ciertas funcionalidades hechas",
              "Está enfocados para ver cierta información lo más absurdamente posible",
            ],
          },
          {
            heading: "Debilidades",
            items: [
              "Deja muchos datos importantes por fuera.",
              "La interfaz de usuario es accesible desde la computadora, no desde el celular",
            ],
          },
          {
            heading: "Puntos de mejora",
            items: [
              "Detallar más la información de las transacciones, que no sea un simple título, monto y tipo de transacción. Sino que se puedan asociar los proyectos o que tal vez se pueda ver incluso quién fue el que cargó la transacción, dónde fue, etcétera",
              "Será una interfaz visual accesible para ingresar desde el celular y no tener que verlo solo desde la computadora y poder consultar la información fácilmente desde una reunión presencialmente, además de más bonita",
            ],
          },
        ],
      },
      {
        title: "¿Qué incluye la primera versión del software como solución?",
        subtitle: "Comenzamos con lo esencial",
        blocks: [
          {
            heading: "Incluye",
            items: [
              "Finanzas simples: registro de ingresos y egresos, con filtros por fecha, tipo y monto.",
              "Detalle de cada movimiento: más allá de lo básico para poder ver la evolución y tener más control de quién hizo qué",
              "Ubicación del bus por GPS: tanto ubicación en tiempo real y un mapa para poder visualizar",
              "Diseño adaptable: funciona en teléfono y en computadora.",
            ],
          },
          {
            heading: "No incluye (por ahora)",
            items: [
              "Extracción de montos automática: con base en la carga de facturas",
              "Gestión de proyectos: con sus tareas relacionadas y porcentaje de progreso",
              "Carga de comprobantes: como documentos",
              "Gráficos y reportes: de la situación actual como de la evolución en el tiempo",
            ],
          },
        ],
      },
      {
        title: "¿Cómo la junta registra un movimiento financiero?",
        subtitle: "Son 4 pasos y se realizan en menos de un minuto",
        blocks: [
          {
            heading: "Paso 1",
            text: "Clickear el botón “Agregar” debajo de “Todos los movimientos”",
            image: "/adi-baidambu/registrar-paso-1.png",
          },
          {
            heading: "Paso 2",
            text: "Ingresar los datos principales",
            image: "/adi-baidambu/registrar-paso-2.png",
          },
          {
            heading: "Paso 3",
            text: "Ingresar los datos detalles",
            image: "/adi-baidambu/registrar-paso-3.png",
          },
          {
            heading: "Paso 4",
            text: "Ingresar los datos de trazabilidad (no son obligatorios llenarlos de una vez)",
            image: "/adi-baidambu/registrar-paso-4.png",
          },
          {
            heading: "Listo",
            text: "La nueva transacción aparece y los montos fueron actualizados",
            image: "/adi-baidambu/registrar-listo.png",
          },
        ],
      },
      {
        title: "¿Cómo la junta elimina un movimiento financiero?",
        subtitle: "Son 4 pasos y se realizan en menos de un minuto",
        blocks: [
          {
            heading: "Paso 1",
            text: "Clickear la tarjeta de la transacción a eliminar",
            image: "/adi-baidambu/eliminar-paso-1.png",
          },
          {
            heading: "Paso 2",
            text: "Clickear el botón rojo “Eliminar” de abajo",
            image: "/adi-baidambu/eliminar-paso-2.png",
          },
          {
            heading: "Paso 3",
            text: "Clickear el botón rojo para confirmar de abajo",
            image: "/adi-baidambu/eliminar-paso-3.png",
          },
          {
            heading: "Paso 4",
            text: "Esperar un segundo la redirección automática",
            image: "/adi-baidambu/eliminar-paso-4.png",
          },
          {
            heading: "Listo",
            text: "La tarjeta no aparece y los montos fueron actualizados",
            image: "/adi-baidambu/eliminar-listo.png",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Compras internacionales en un solo lugar",
    client: null,
    description:
      "Del chat al control de importaciones de máquinas estéticas asiáticas. Compras, pedidos y clientes desde el celular.",
    category: "Software web",
    projectType: "Propuesta conceptual (proyecto personal)",
    thumbnailURL: "/thumbnail-proyecto-3.png",
    slides: [],
  },
  {
    id: 4,
    title: "Portal de clientes para procesos de búsqueda laboral",
    client: "Human Capital and Advice",
    description:
      "Una propuesta de portal para que cada cliente consulte el avance de su proceso de Job Hunting, sus oportunidades y las próximas tareas.",
    category: "Software web, portal de clientes",
    projectType: "Proyecto en progreso",
    thumbnailURL: "/human-capital-and-advice/portal-clientes.png",
    slides: [
      {
        title: "Información clara para cada proceso",
        subtitle: "El contexto",
        blocks: [
          {
            text: "Human Capital and Advice acompaña a personas en su búsqueda laboral. La documentación describe información de seguimiento gestionada internamente en hojas de cálculo y distribuida entre distintas plataformas; el reto planteado es mostrar a cada cliente, de forma sencilla, la información relevante de su propio proceso.",
          },
          {
            heading: "El objetivo",
            text: "Dar visibilidad al estado actual y a la evolución del proceso de Job Hunting, usando la información recopilada por el equipo interno y sin exponer datos internos o sensibles.",
          },
        ],
      },
      {
        title: "Un portal enfocado en el avance del cliente",
        subtitle: "La propuesta",
        blocks: [
          {
            text: "La propuesta organiza la experiencia del cliente alrededor de la información necesaria para entender su proceso y dar seguimiento a las próximas acciones.",
            items: [
              "Consultar la fase actual y el avance general del proceso.",
              "Revisar oportunidades laborales y postulaciones en curso.",
              "Ver próximas entrevistas, sesiones y tareas de coaching.",
              "Acceder a documentos relacionados con su proceso.",
            ],
          },
          {
            heading: "Un espacio para el equipo HCA",
            text: "La documentación también plantea un espacio interno para gestionar clientes, registrar acciones y dar seguimiento a procesos y tareas. Las notas internas y otra información de uso exclusivo del equipo se mantienen fuera de la vista del cliente.",
          },
        ],
      },
      {
        title: "Un proyecto todavía en desarrollo",
        subtitle: "Estado del proyecto",
        blocks: [
          {
            text: "La documentación disponible registra el proyecto en progreso, en la fase de planificación inicial y con la propuesta enviada. También registra mockups simples para algunas vistas del portal de clientes y del equipo HCA.",
          },
          {
            text: "Como el proyecto continúa en curso, este caso presenta el problema y la dirección propuesta sin atribuir resultados finales ni funcionalidades ya desplegadas.",
          },
        ],
      },
    ],
  },
];

export default portfolioProjects;
