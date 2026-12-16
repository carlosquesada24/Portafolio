import type { PortfolioProject } from "./types";

const comprasInternacionales: PortfolioProject = {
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
  };

export default comprasInternacionales;
