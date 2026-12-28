import type { PortfolioProject } from "./types";

const comprasInternacionales: PortfolioProject = {
    id: 3,
    title: "¿Y este producto de quién es?",
    client: "Pedro Medinila y sus socios",
    description:
      "De multiples lugares al control centralizado. Compra de máquinas estéticas para spa's. Compras, catálogo, costos y clientes desde el celular",
    category: "Software web",
    projectType: "Proyecto en progreso · planificación inicial (pre-propuesta)",
    thumbnailURL: "/chinese-purchases-platform/thumbnail-4.jpeg",
    industry: "Logística compras internacionales",
    slides: [
      // {
      //   title: "Compras internacionales en un solo lugar",
      //   subtitle: "Contexto del negocio",
      //   blocks: [
      //     {
      //       text: "Pedro Medinila y sus socios gestionan la importación de máquinas de estética para sus clientes en Costa Rica. La captación y atención ocurre por canales de conversación, mientras que las compras se realizan en distintas plataformas internacionales. El tema es que es difícil el proceso de la compra y el de la entrega",
      //     },
      //     // {
      //     //   heading: "Una operación entre varias plataformas",
      //     //   text: "Pedro y sus socios tienen un emprendimiento de compra de maquinaria estética en plataformas asiáticas. ",
      //     //   items: [
      //     //     "Los clientes llegan por canales como WhatsApp, Instagram, Facebook o TikTok.",
      //     //     "Las compras pueden gestionarse en Alibaba, AliExpress, Temu o Amazon.",
      //     //     "El sistema descrito en la documentación es una herramienta web interna para organizar clientes, productos, compras y pedidos.",
      //     //   ],
      //     //   image:
      //     //     "/chinese-purchases-platform/informacion-entre-varios-lugares.jpg",
      //     // },
      //   ],
      // },
      {
        title: "El villano: la información fragmentada",
        subtitle: "El antes",
        blocks: [
          // {
          //   text: "La información está desconectada, desvinculada en múltiples lugares. A pesar de ser información real no muestra todo el panorama completo. Por ejemplo: Productos en AliExpress, Cálculos de costos en Excel (con algunos detalles de los productos), Información de clientes, pedidos y tiempos de entrega en Notion (con algunos detalles de los productos, costos, etc), Comunicación con los clientes por WhatsApp.  Esto provoca varias cosas: 1- Hayan muchos pasos de copiar y pegar mecánicos para modificar los datos, las piezas del Lego, los ladrillos que, unidos, le han sentido a la casa como un todo nuevo y diferente: pasos que no son necesarios en sí aunque el resultado sí lo sea. 2- Más posibilidades de errores al ingresar los datos: pegar datos del producto 2 en el producto 1 del Excel o el Notion, vincular el producto 5 con el cliente 3 cuando era para el 2 y 3- Y más horas de trabajo después de las 5 de la tarde. Frustración porque se siente que el despegue del negocio se atrasa cada vez más ya que esas valiosas de trabajo después de las 5 de la tarde de su trabajo principal a tiempo completo de lunes a viernes, muchas veces no se destina a avanzar con el negocio resolviendo problemas complejos o a vender, sino a tareas operativas mecánicas, como corregir información mal pegada. ",
          // },
           {
            paragraphList: ["La información está desconectada, desvinculada en múltiples lugares. A pesar de ser información real no muestra todo el panorama completo. Por ejemplo:"],
            images: [],
            items: [
              "Productos en AliExpress",
              "Cálculos de costos en Excel (con algunos detalles de los productos)",
              "Información de clientes, pedidos y tiempos de entrega en Notion (con algunos detalles de los productos, costos, etc)",
              "Comunicación con los clientes por WhatsApp",
              "Esto provoca varias cosas:"
            ]
          },
          {
            heading: "01 - Mucho copiar y pegar",
            paragraphList: ["Hayan muchos mecánicos para modificar los datos, las piezas del Lego, los ladrillos que, unidos, le han sentido a la casa como un todo nuevo y diferente: pasos que no son necesarios en sí aunque el resultado sí lo sea."],
            images: ["/chinese-purchases-platform/Pasos para ver el estado actual de una compra de un cliente.png"],
          },
          {
            heading: "02 - Más errores",
            paragraphList: ["Se disparan las posibilidades de errores al ingresar los datos: pegar datos del producto 2 en el producto 1 del Excel o el Notion, vincular el producto 5 con el cliente 3 cuando era para el 2"],
            images: ["/chinese-purchases-platform/Errores manuales, desvinculados los productos de los clientes.png"],
          },
          {
            heading: "03 - Más horas de trabajo (innecesarias)",
            paragraphList: ["Después de las 5 de la tarde. Frustración porque se siente que el despegue del negocio se atrasa cada vez más ya que esas valiosas de trabajo después de las 5 de la tarde de su trabajo principal a tiempo completo de lunes a viernes, muchas veces no se destina a avanzar con el negocio resolviendo problemas complejos o a vender, sino a tareas operativas mecánicas, como corregir información mal pegada."],
            images: ["/chinese-purchases-platform/Division de horas trabajadas.png"]
          }
        ],
      }, 
      {
        title: "El guía",
        subtitle: "Hallazgos de estudio de mercado",
        blocks: [
          {
            paragraphList: ["He visto este patrón en otros escenarios pero con una máscara diferente. Desde recopilar facturas para contabilidad y finanzas personales, es una mierda y el esfuerzo se siente grande, a pesar de que no es levantar 200 kg en el gimnasio.", "Muchas veces eso y los errores vienen de resolver muchas tareitas pequeñas y de que no haya claridad en la información ni en cómo se ejecuta correctamente de forma simple.", "Soy Carlos Quesada, desarrollador de sistemas de información. Antes de proponer nada, estudié cómo Amazon y AliExpress resuelven las compras y el trackeo"],
            images: [],
          },
          {
            heading: "Lo que hacen bien: ",
            paragraphList: [""],
            images: [],
            items: [
              "Ambas cuentan con una lógica de compra amplia",
              "AliExpress presenta interfaces más intuitivas que Amazon, aunque sigue siendo limitadas.",
            ],
          },
         {
            heading: "Lo que les falta:",
            paragraphList: [""],
            images: ["/chinese-purchases-platform/Aliexpress - View orders Finished - Desktop.png"],
            items: [
              "Ninguna tiene una forma sencilla de manejar clientes (un CRM).",
              "Están pensadas para la compra individual, no para coordinar compras de varios clientes en varias plataformas.",
              "Ninguna tiene un portal donde cada cliente vea solo el avance de su pedido.",
              "Sus pantallas funcionan, pero cuestan, sobre todo para alguien que no es muy ágil con la tecnología o que está trabajando todo el día.",
              "En AliExpress y Temu hay que verificar la confiabilidad del producto y del proveedor, porque no todos cumplen los estándares que anuncian."
            ],
          }
        ],
      },
      // {
      //   title: "Una experiencia pensada para la operación real",
      //   subtitle: "Oportunidades identificadas",
      //   blocks: [
      //     {
      //        text: "El análisis apunta a simplificar y ofrecer claridad al centralizar y vincular la información de clientes, compras y productos.",
      //       items: [
      //         "Ver el estado de todo en un solo lugar, desde el celular o desde la computadora (donde más se les facilite).",
      //         "Que cada producto sepa a quién pertenece desde que se compra",
      //         "Reducir el 'copiar y pegar' entre plataformas y Excel a un nivel mínimo y simple",   
      //       ],
      //     },
         
      //   ],
      // },
      {
        title: "El plan",
        subtitle: "Solución propuesta",
        blocks: [
          {
            paragraphList: ["Una aplicación web de gestión interna que crece por etapas:"],
            images: [],
            items: [
            
              "Centralizar. Clientes, compras, subcompras y productos en un solo lugar, accesible desde el celular o la computadora.",
              "Vincular. Cada producto queda ligado a su cliente desde el momento de la compra, aunque el pedido se arme con órdenes de varias plataformas.",
              "Dar seguimiento. Cada producto y cada compra tiene su estado de compra y de envío, y todo se ve en una sola pantalla, como lista o como tablero Kanban. Al tocar una tarjeta se abre el detalle.",
              "Abrirle la puerta al cliente (etapa posterior). Un portal sencillo donde cada cliente ve el estado de su compra.",
              "Pensado para el celular: pantallas pequeñas y como máximo seis datos clave por tarjeta."
            ],
          },
        ],
      },
      
      // {
      //   title: "Una plataforma interna, ampliable por etapas",
      //   subtitle: "Solución propuesta",
      //   blocks: [
      //     {
      //       text: "Una aplicación web de gestión interna que reúna clientes, compras, subcompras y productos en una sola operación. Cada producto se relacionaría con su cliente y conservaría su propio seguimiento, incluso cuando la compra requiera órdenes de varias plataformas.",
      //       items: [
      //         // "Diseñar primero para celular y mostrar solo los datos necesarios para reconocer cada compra.",
      //         // "Agrupar las compras en vistas de lista o Kanban por cliente y estado, para ubicar rápidamente qué está pendiente y a quién corresponde.",
      //         // "Registrar una compra general con subcompras por plataforma y asignar cada producto al cliente correspondiente.",
      //         // "Dar seguimiento al estado de envío de cada producto, con su número de guía y fecha estimada de llegada, y facilitar la consulta de lo que tiene pendiente cada cliente.",
      //         // "Explorar una vista de cliente con una línea de tiempo simple y solo la información autorizada para compartir.",
      //         "Una pantalla de gestión para todas las compras. Que se puedan ver como una lista o en formato Kanban y revisar el detalle de cada compra en específico al clickear la tarjeta.",
      //         "Categorizar las compras por 'Estados de compra y de envío' por producto para distinguir la evolución de cada parte del pedido. Por producto especifico y en general por compra.",
      //         "Una experiencia enfocada primero para usar en celular de pantallas pequeñas, con un máximo de seis datos clave por tarjeta.",
      //         "Como etapa posterior, un portal para que cada cliente vea el estado de su compra de una forma simple.",
      //       ],
      //     },
      //   ],
      // },
      {
        title: "Así se ve en la práctica: Crear una compra de varios productos en una sola plataforma",
        subtitle: "Usuario interno - Desde el celular",
        type: "flow",
        blocks: [
          {
            heading: "Paso 1",
            paragraphList: ["Clickear el botón “Agregar compra” debajo del título “Todas las compras"],
            images: ["/chinese-purchases-platform/flujo-1/crear-compra-paso-1.png"],
          },
          {
            heading: "Paso 2",
            paragraphList: ["Rellenar la información principal del formulario y clickear “Siguiente”"],
            images: ["/chinese-purchases-platform/flujo-1/crear-compra-paso-2.png"],
          },
          {
            heading: "Paso 3",
            paragraphList: ["Seleccionar si es una compra de una o múltiples plataformas y clickear “Crear”"],
            images: ["/chinese-purchases-platform/flujo-1/crear-compra-paso-3.png"],
          },
          {
            heading: "Paso 4",
            paragraphList: ["Agregar los productos"],
            images: ["/chinese-purchases-platform/flujo-1/crear-compra-paso-4.png"],
          },
          {
            heading: "Paso 5",
            paragraphList: ["Rellenar la información de cada producto en específico al clickear la tarjeta de cada uno"],
            images: ["/chinese-purchases-platform/flujo-1/crear-compra-paso-5.png"],
          },
          {
            heading: "Paso 6",
            paragraphList: ["Rellenar la información de pago y clickear el botón 'Guardar compra'"],
            images: ["/chinese-purchases-platform/flujo-1/crear-compra-paso-6.png"],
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
