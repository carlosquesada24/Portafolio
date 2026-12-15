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
  type?: "flow";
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
    title: "Compra de tiquetes en línea (rediseño)",
    client: "Musoc",
    description:
      "Selección de asientos de bus clara y fácil (sobre todo desde el celular)",
    category: "Software web, rediseño",
    projectType: "Propuesta conceptual (proyecto personal)",
    thumbnailURL: "/thumbnail-proyecto-3.png",
    slides: [
      // {
      //   title: "Antes",
      //   blocks: [
      //     {
      //       text: "La compra de tiquetes en línea del sitio web de Musoc funciona (a veces), pero el paso de seleccionar los asientos es confuso y es propenso a errores. Acá algunos problemas y puntos de mejora:",
      //       items: [
      //         "Los bloques de los asientos son muy pequeños y cuesta seleccionarlos desde el celular.",
      //         "No se distingue fácil qué asiento seleccionó el usuario y cuáles están ocupados.",
      //         "Se pueden seleccionar más asientos que la cantidad de tiquetes indicada previamente.",
      //         'Se pueden seleccionar asientos antes de elegir el horario y la fecha. Si luego ese asiento resulta ocupado, aparece como "seleccionado" y "ocupado" a la vez, y el error solo se detecta justo antes de pagar.',
      //         "La fecha del viaje se muestra en formato mes/día/año (09/23/2026), poco natural en Costa Rica.",
      //       ],
      //     },
      //     {
      //       heading: "Vista selección de asientos",
      //       text: "Smartphone",
      //       image: "/musoc/antes-selector-de-asientos-smartphone.png",
      //     },
      //     {
      //       heading: "Vista selección de asientos",
      //       text: "PC laptop",
      //       image: "/musoc/antes-selector-de-asientos-laptop.png",
      //     },
      //      {
      //       heading: "Vista del segundo paso del formulario de compra",
      //       text: "Smartphone",
      //       image: "/musoc/antes-formulario-smartphone.png",
      //     },
      //   ],
      // },
      {
        title: "Antes",
        blocks: [
          {
            text: "La compra de tiquetes en línea del sitio web de Musoc funciona (a veces), pero el paso de seleccionar los asientos es confuso y es propenso a errores. Acá algunos problemas y puntos de mejora:",
            // items: [
            //   "Los bloques de los asientos son muy pequeños y cuesta seleccionarlos desde el celular.",
            //   "No se distingue fácil qué asiento seleccionó el usuario y cuáles están ocupados.",
            //   "Se pueden seleccionar más asientos que la cantidad de tiquetes indicada previamente.",
            //   'Se pueden seleccionar asientos antes de elegir el horario y la fecha. Si luego ese asiento resulta ocupado, aparece como "seleccionado" y "ocupado" a la vez, y el error solo se detecta justo antes de pagar.',
            //   "La fecha del viaje se muestra en formato mes/día/año (09/23/2026), poco natural en Costa Rica.",
            // ],
          },
          // {
          //   heading: "Vista selección de asientos",
          //   text: "Smartphone",
          //   image: "/musoc/antes-selector-de-asientos-smartphone.png",
          // },
          // {
          //   heading: "Vista selección de asientos",
          //   text: "PC laptop",
          //   image: "/musoc/antes-selector-de-asientos-laptop.png",
          // },
          //  {
          //   heading: "Vista del segundo paso del formulario de compra",
          //   text: "Smartphone",
          //   image: "/musoc/antes-formulario-smartphone.png",
          // },
        ],
      },
      {
        title: "Puntos débiles, detalle uno por uno",
        blocks: [
          {
            heading: "01 - Asientos difíciles de seleccionar ",
            // text: "Asiento “9” seleccionado. Teléfono celular",
            image: "/musoc/antes-selector-de-asientos-smartphone.png",
            items: [
              "Los bloques de los asientos son muy pequeños y cuesta seleccionarlos desde el celular.",
              "No se distingue fácil qué asiento seleccionó el usuario y cuáles están ocupados.",
            ],
          },

          // {
          //   heading: "02 - Error lógico",
          //   // text: "Asiento “9” seleccionado. Teléfono celular",
          //   image: "/musoc/solucion-seleccion-asientos.png",
          //   items: [
          //     "Se puede seleccionar el asiento antes de seleccionar el día y la hora.",
          //     "Esto puede llevar a confusiones y errores en la selección.",
          //     "Esto puede ser un problema porque Lorem. devoluciones: que la persona llegue y resulta que se tiene que devolver, comprar otro tiquete, etcétera. Incluso la propia persona que trabaja en los tiquetes tiene que trabajar extra. ",
          //   ],
          // },

          {
            heading: "02 - Fechas no tan fáciles de entender",
            // text: "Asiento “9” seleccionado. Teléfono celular",
            image: "/musoc/antes-formulario-smartphone.png",
            items: [
              "La fecha del viaje se muestra en formato mes/día/año (09/23/2026), poco natural en Costa Rica.",
              "Por ejemplo: 09/23/2026 en vez de 'Viernes 23 de septiembre, 2026.'",
            ],
          },
        ],
      },
      // {
      //   title: "Solución",
      //   blocks: [
      //     {
      //       text: "Rediseñé el selector de asientos y el formulario de compra con estas mejoras:",
      //       items: [
      //         "Asientos más grandes, fáciles de tocar con el dedo en el celular.",
      //         "Colores claros para identificar el estado de selección de cada bloque: gris para disponible, verde para seleccionado y rojo para no disponible, con una leyenda visible arriba.",
      //         "Explicación simple de los colores por estado de selección",
      //         "Contador de asientos seleccionados, para no tener que buscar en el mapa del bus.",
      //         "Validación en orden: solo se pueden elegir asientos después de definir la fecha y el horario, lo que evita errores al final de la compra.",
      //         'Fecha en lenguaje natural, por ejemplo "Viernes 25 de septiembre, 2026", sin fechas pasadas habilitadas.',
      //       ],
      //     },
      //     {
      //       text: "Como beneficio, el cliente compra con menos dudas y menos errores, y la empresa reduce las ventas que fallan en el último paso.",
      //     },
      //     {
      //       heading: "Nueva vista - Selección de asientos",
      //       text: "Asiento “9” seleccionado. Teléfono celular",
      //       image: "/musoc/solucion-seleccion-asientos.png",
      //       items: [
      //         "Ejemplo",
      //       ],
      //     },
      //     {
      //       heading: "Nueva vista - Formulario paso 2",
      //       text: "Asiento seleccionado. Teléfono celular",
      //       image: "/musoc/solucion-formulario-paso-2.png",
      //     },
      //   ],
      // },

        {
        title: "Solución",
        blocks: [
          {
            heading: "01 - Más grande, más fácil",
            image: "/musoc/solucion-seleccion-asientos.png",
            items: [
              "Asientos más grandes, fáciles de tocar con el dedo en el celular.",
              "Colores claros para identificar el estado de selección de cada bloque: gris para disponible, verde para seleccionado y rojo para no disponible, con una leyenda visible arriba.",
              "Explicación simple de los colores por estado de selección",
              "Contador de asientos seleccionados, para no tener que buscar en el mapa del bus.",
              
            ],
          },
          {
            heading: "02 - Fechas sin pensar",
            image: "/musoc/solucion-formulario-paso-2.png",
            items: [
             
              'Fecha en lenguaje natural, por ejemplo "Viernes 25 de septiembre, 2026", sin fechas pasadas habilitadas.',
              "Un texto en el cual se muestre cuántos asientos se seleccionaron correctamente. Esto para evitar tener que entrar de nuevo al componente y revisar."
            ],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Gestión de finanzas - ADI Baidambú",
    client: "ADI Baidambú",
    description:
      "App web de transparencia comunal: finanzas claras y ubicación del bus en tiempo real para los vecinos de Baidambú.",
    category: "Software web",
    projectType: "Propuesta conceptual (proyecto personal)",
    thumbnailURL: "/thumbnail-proyecto-1.png",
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
            image: "/adi-baidambu/caos vs orden en finanzas.svg",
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
            image: "/adi-baidambu/Mockup desktop ADI CR.png",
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
        type: "flow",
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
        type: "flow",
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
    client: "Pedro Medinila y sus socios",
    description:
      "Del chat al control de importaciones de máquinas estéticas asiáticas. Compras, pedidos y clientes desde el celular.",
    category: "Software web",
    projectType: "Proyecto en progreso · planificación inicial (pre-propuesta)",
    thumbnailURL: "/thumbnail-proyecto-2.png",
    slides: [
      {
        title: "Compras internacionales en un solo lugar",
        subtitle: "Contexto del negocio",
        blocks: [
          {
            text: "Pedro Medinila y sus socios gestionan la importación de máquinas de estética para sus clientes en Costa Rica. La captación y atención ocurre por canales de conversación, mientras que las compras se realizan en distintas plataformas internacionales.",
          },
          {
            heading: "Una operación entre varias plataformas",
            text: "Una necesidad de compra puede reunir productos para más de un cliente y requerir órdenes separadas en distintos proveedores. Para el negocio, hace falta relacionar cada producto con su cliente y conservar el estado de compra y envío correspondiente.",
            items: [
              "Los clientes llegan por canales como WhatsApp, Instagram, Facebook o TikTok.",
              "Las compras pueden gestionarse en Alibaba, AliExpress, Temu o Amazon.",
              "El sistema descrito en la documentación es una herramienta web interna para organizar clientes, productos, compras y pedidos.",
            ],
            image:
              "/chinese-purchases-platform/informacion-entre-varios-lugares.jpg",
          },
        ],
      },
      {
        title: "La información está repartida entre varios espacios",
        subtitle: "El problema",
        blocks: [
          {
            text: "Los datos necesarios para atender un pedido están distribuidos entre conversaciones, Notion, hojas de cálculo, comprobantes de pago y paneles de proveedores. Cuando un cliente consulta el avance, los socios deben reunir manualmente la información del producto, el pago y el envío.",
          },
          {
            heading: "Dificultad para seguir cada pedido",
            text: "Una compra puede incluir productos de distintos clientes y órdenes de diferentes plataformas. Sin una vista común, cuesta identificar rápidamente quién pidió cada producto, en qué estado está y qué información puede compartirse con cada cliente.",
            items: [
              "La información de clientes, compras y seguimiento no está centralizada.",
              "Los productos de una misma compra deben asignarse a sus respectivos clientes.",
              "La consulta de avances depende de revisar varias fuentes y reconstruir el contexto.",
            ],
            image: "/chinese-purchases-platform/No se vinculan los productos comprados por cliente.png",
          },
        ],
      },
      {
        title: "Lo aprendido al comparar plataformas de compra",
        subtitle: "Hallazgos de benchmarking",
        blocks: [
          {
            text: "El benchmarking documentado compara Amazon, AliExpress y Temu para entender cómo resuelven la compra y el seguimiento. El análisis identifica capacidades útiles, junto con fricciones para una operación que gestiona pedidos de varias personas desde el celular.",
          },
          {
            heading: "Fortalezas y fricciones observadas",
            items: [
              "Amazon cuenta con una lógica de compra completa, pero sus vistas de gestión y seguimiento se perciben cargadas de información y poco prácticas para el trabajo móvil.",
              "AliExpress presenta vistas de compra más intuitivas, aunque el análisis señala dificultades en la gestión interna y el seguimiento.",
              "En AliExpress y Temu, la confiabilidad del producto o del proveedor requiere revisión; el análisis también señala dudas sobre la calidad, las promociones y las devoluciones.",
              "Las plataformas revisadas se enfocan en la compra individual y no en coordinar una compra para varios clientes ni mostrar a cada persona solo el avance de su pedido.",
              "El trabajo de los socios desde el celular contrasta con experiencias orientadas principalmente a computadora.",
            ],
            image: "/chinese-purchases-platform/Aliexpress - View orders - Awaiting delivery - Desktop.png"
          },
           {
            heading: "Fortalezas y fricciones observadas",
            items: [
              "Amazon cuenta con una lógica de compra completa, pero sus vistas de gestión y seguimiento se perciben cargadas de información y poco prácticas para el trabajo móvil.",
            ],
            image: "/chinese-purchases-platform/Aliexpress - View orders Finished - Desktop.png"
          },
        ],
      },
      {
        title: "Una experiencia pensada para la operación real",
        subtitle: "Oportunidades identificadas",
        blocks: [
          {
            text: "El análisis apunta a reducir el trabajo de buscar información y hacer más claro el seguimiento de compras que agrupan productos para distintos clientes. Las oportunidades se plantean como mejoras por explorar dentro del proyecto.",
            items: [
              "Diseñar primero para celular y mostrar solo los datos necesarios para reconocer cada compra.",
              "Agrupar las compras en vistas de lista o Kanban por cliente y estado, para ubicar rápidamente qué está pendiente y a quién corresponde.",
              "Registrar una compra general con subcompras por plataforma y asignar cada producto al cliente correspondiente.",
              "Dar seguimiento al estado de envío de cada producto, con su número de guía y fecha estimada de llegada, y facilitar la consulta de lo que tiene pendiente cada cliente.",
              "Explorar una vista de cliente con una línea de tiempo simple y solo la información autorizada para compartir.",
            ],
            image:
              "/chinese-purchases-platform/multiples-plataformas-por-compra.jpg",
          },
          {
            heading: "Mejoras para etapas posteriores",
            text: "La documentación también propone simplificar el costeo y comparar productos y proveedores. La carga asistida desde enlaces o imágenes aparece como una posibilidad futura, no como una capacidad existente ni una decisión cerrada.",
          },
        ],
      },
      {
        title: "Una plataforma interna, ampliable por etapas",
        subtitle: "Solución propuesta",
        blocks: [
          {
            text: "La dirección propuesta es una aplicación web interna que reúna clientes, compras, subcompras y productos en una sola operación. Cada producto se relacionaría con su cliente y conservaría su propio seguimiento, incluso cuando la compra requiera órdenes de varias plataformas.",
            items: [
              "Un espacio de gestión para consultar compras en lista o Kanban y revisar su detalle.",
              "Estados de compra y de envío por producto para distinguir el avance de cada parte del pedido.",
              "Una experiencia mobile-first que se pueda usar desde una pantalla de 360 px, con un máximo de seis datos clave por tarjeta.",
              "Como criterios de interacción iniciales, registrar una compra en menos de dos minutos y cambiar su estado desde Kanban con hasta dos gestos; contemplar contraste WCAG AA y áreas táctiles de al menos 44 px.",
              "Como posible etapa posterior, un portal que comparta con cada cliente una línea de tiempo sencilla sin exponer información interna.",
            ],
          },
          {
            heading: "Planificación todavía por validar",
            text: "La documentación registra la fase de planificación inicial o pre-propuesta. La selección de ideas viables y la aprobación del cliente siguen pendientes; por eso, esta solución y sus etapas describen una propuesta en desarrollo, no funcionalidades implementadas.",
          },
        ],
      },
      {
        title: "¿Cómo se crea una compra simple?",
        type: "flow",
        blocks: [
          {
            heading: "Paso 1",
            text: "Clickear el botón “Agregar compra” debajo del título “Todas las compras",
            image:
              "/chinese-purchases-platform/flujo-1/crear-compra-paso-1.png",
          },
          {
            heading: "Paso 2",
            text: "Rellenar la información principal del formulario y clickear “Siguiente”",
            image:
              "/chinese-purchases-platform/flujo-1/crear-compra-paso-2.png",
          },
          {
            heading: "Paso 3",
            text: "Seleccionar si es una compra de una o múltiples plataformas y clickear “Crear”",
            image:
              "/chinese-purchases-platform/flujo-1/crear-compra-paso-3.png",
          },
          {
            heading: "Paso 4",
            text: "Agregar los productos",
            image:
              "/chinese-purchases-platform/flujo-1/crear-compra-paso-4.png",
          },
          {
            heading: "Paso 5",
            text: "Rellenar la información de cada producto en específico al clickear la tarjeta de cada uno",
            image:
              "/chinese-purchases-platform/flujo-1/crear-compra-paso-5.png",
          },
          {
            heading: "Paso 6",
            text: "Rellenar la información de pago y clickear el botón 'Guardar compra'",
            image:
              "/chinese-purchases-platform/flujo-1/crear-compra-paso-6.png",
          },
          // {
          //   heading: "Wireframe",
          //   image: "/chinese-purchases-platform/flujo-1/Flujo de usuario 1 wireframe.png",
          // },
        ],
      },
    ],
  },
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
];

export default portfolioProjects;
