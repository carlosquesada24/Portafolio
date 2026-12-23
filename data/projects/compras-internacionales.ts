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
    slides: [
      {
        title: "Compras internacionales en un solo lugar",
        subtitle: "Contexto del negocio",
        blocks: [
          {
            text: "Pedro Medinila y sus socios gestionan la importación de máquinas de estética para sus clientes en Costa Rica. La captación y atención ocurre por canales de conversación, mientras que las compras se realizan en distintas plataformas internacionales. El tema es que es difícil el proceso de la compra y el de la entrega",
          },
          // {
          //   heading: "Una operación entre varias plataformas",
          //   text: "Pedro y sus socios tienen un emprendimiento de compra de maquinaria estética en plataformas asiáticas. ",
          //   items: [
          //     "Los clientes llegan por canales como WhatsApp, Instagram, Facebook o TikTok.",
          //     "Las compras pueden gestionarse en Alibaba, AliExpress, Temu o Amazon.",
          //     "El sistema descrito en la documentación es una herramienta web interna para organizar clientes, productos, compras y pedidos.",
          //   ],
          //   image:
          //     "/chinese-purchases-platform/informacion-entre-varios-lugares.jpg",
          // },
        ],
      },
      {
        title: "El villano: la información dispersa",
        subtitle: "Problema",
        blocks: [
          {
            text: "Los datos de cada pedido están repartidos entre WhatsApp, los chats de redes sociales, las notas del teléfono, un cuaderno, varios Excel, AliExpress y Amazon. Y cada socio lleva sus propias notas y sus propios archivos.",
            items: [
              "Problema externo. Las plataformas muestran qué se está comprando, pero no para quién. Para saber qué producto le pertenece a cada cliente hay que copiar la información de la plataforma, pegarla en un Excel y reordenarla a mano.",
              "Problema interno. Siempre queda la duda de si la información está al día. Se pierde más tiempo revisando y corrigiendo datos que atendiendo clientes, y cada pedido nuevo suma otra cosa que vigilar.",
              "Problema filosófico. Quien confía su compra a otra persona merece saber en qué va sin tener que preguntar dos veces."
            ]
          },
          {
            heading: "01 - Dificultad para seguir cada pedido",
            // text: "Una compra puede incluir productos de distintos clientes y órdenes de diferentes plataformas. Sin una vista común, cuesta identificar rápidamente quién pidió cada producto, en qué estado está y qué información puede compartirse con cada cliente.",
            text: "La información vive en múltiples lugares: chats de WhatsApp, chats de redes sociales como puntos de contacto con los clientes, Notas del teléfono, cuaderno, Excel, AliExpress, Amazon, etc. Tanto de clientes, compras y seguimiento.",
            items: [
              "Esto escala si cada uno tiene sus propias notas y archivos de Excel.",
              "Esto provoca que tarde o temprano haya desorganización por información desactualizada y por ende peor servicio al cliente, porque responden más tarde o entregan productos incorrectos. Hay más trabajo al revisar/organizar si la información es correcta y actualizada."
            ],
            image: "/chinese-purchases-platform/informacion-entre-varios-lugares.jpg",
          },
            {
            heading: "02 - Complejidad en relacionar los productos con sus clientes",
            // text: "Una compra puede incluir productos de distintos clientes y órdenes de diferentes plataformas. Sin una vista común, cuesta identificar rápidamente quién pidió cada producto, en qué estado está y qué información puede compartirse con cada cliente.",
            text: "Las Plataformas dan información de los productos en proceso que se están comprando, pero no están asociados que producto pertenece a qué cliente.",

            items: [
              "Esta asociación se tiene que hacer después, copiando y pegando información y reordenándola desde la plataforma a un Excel.",
              "Eso provoca: Posibles fallas al introducir la información manual de forma incorrecta por error, posibles fallas en las entregas, trabajo extra mecánico, aumento de costos de tiempo y dinero",
            ],
            image: "/chinese-purchases-platform/No se vinculan los productos comprados por cliente.png",
          },
          // {
          //   heading: "03 - Falta de tiempo libre",
          //   // text: "Una compra puede incluir productos de distintos clientes y órdenes de diferentes plataformas. Sin una vista común, cuesta identificar rápidamente quién pidió cada producto, en qué estado está y qué información puede compartirse con cada cliente.",
          //   text: "Ese trabajo extra es el causante de que después del trabajo principal, se tengan que dedicar entre 1 a 5 horas y no enfocándolo a lo que gusten.",

          //   items: [
          //     "Esta asociación se tiene que hacer después, copiando y pegando información y reordenándola de la plataforma a un Excel.",
          //     "Eso provoca: Posibles fallas en las entregas, trabajo extra mecánico X, Y, Z.",
          //   ],
          //   image: "/chinese-purchases-platform/No se vinculan los productos comprados por cliente.png",
          // },
        ],
      },
      //  {
      //   title: "El guía",
      //   subtitle: "Hallazgos de estudio de mercado",
      //   blocks: [
      //     {
      //       text: "Compara Amazon y AliExpress para entender cómo resuelven la compra y el seguimiento.",
      //     },
      //     {
      //       heading: "Debilidades y puntos débiles",
      //       items: [
      //         "No hay una funcionalidad de CRM simple de usar en ninguna de las dos plataformas.",
      //         "Las interfaces visuales son funcionales, aunque muy complicadas de digerir, sobre todo para una persona que no es lo suficientemente ágil con la tecnología o que tal vez sí lo sea, pero esté constantemente trabajando.",
      //         "En AliExpress y Temu, la confiabilidad del producto o del proveedor requiere revisión porque no hay confiabilidad en que todos los productos cumplan con los estándares que mencionan.",
      //         "Se enfocan en la compra individual y no en coordinar una compra para varios clientes ni varias plataformas.",
      //         "Ninguna de las 2 tiene una funcionalidad de portal de cliente para mostrar a cada uno solo el avance de su pedido", 
      //       ],
      //       // image: "/chinese-purchases-platform/Aliexpress - View orders - Awaiting delivery - Desktop.png"
      //     },
      //      {
      //       heading: "Fortalezas y puntos fuertes",
      //       items: [
      //         "Ambas cuentan con una lógica de compra amplia",
      //         "AliExpress presenta interfaces más intuitivas que Amazon, aunque sigue siendo limitadas.",
      //       ],
      //     },
      //     {
      //       image: "/chinese-purchases-platform/Aliexpress - View orders - Awaiting delivery - Desktop.png",
      //     },
      //     {
      //       image: "/chinese-purchases-platform/Aliexpress - View orders Finished - Desktop.png",
      //     },
      //   ],
      // },
    
      {
        title: "El guía",
        subtitle: "Hallazgos de estudio de mercado",
        blocks: [
          {
            text: "Soy Carlos Quesada, desarrollador de sistemas de gestión a medida, y también tengo formación contable. Sé lo que es tener la información de un negocio regada en Excels, notas y plataformas que no se hablan entre sí. Ya he centralizado operaciones así, por ejemplo en Hotel Café Playa Negra, donde construí una aplicación web que reunió la información financiera del hotel.",
            items: [
              "Antes de proponer nada, estudié cómo Amazon y AliExpress resuelven la compra y el seguimiento:",
            ],
          },
          {
            heading: "Lo que hacen bien: ",
            items: [
              "Ambas cuentan con una lógica de compra amplia",
              "AliExpress presenta interfaces más intuitivas que Amazon, aunque sigue siendo limitadas.",
            ]
          },
         {
            heading: "Lo que les falta:",
            items: [
              "Ninguna tiene una forma sencilla de manejar clientes (un CRM).",
              "Están pensadas para la compra individual, no para coordinar compras de varios clientes en varias plataformas.",
              "Ninguna tiene un portal donde cada cliente vea solo el avance de su pedido.",
              "Sus pantallas funcionan, pero cuestan, sobre todo para alguien que no es muy ágil con la tecnología o que está trabajando todo el día.",
              "En AliExpress y Temu hay que verificar la confiabilidad del producto y del proveedor, porque no todos cumplen los estándares que anuncian."
            ]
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
            text: "Una aplicación web de gestión interna que crece por etapas:",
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
