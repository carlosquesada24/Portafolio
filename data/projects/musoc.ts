import type { PortfolioProject } from "./types";

const musoc: PortfolioProject = {
    id: 1,
    title: "Tocar, fallar, volver a tocar: cuando comprar un tiquete en línea cuesta más que ir a la ventanilla",
    client: "Musoc",
    description:
      "Simplificando la selección de asientos al comprar un tiquete de bus online (desde el celular). Sin tener que ir a comprarlo presencialmente",
    category: "Software web, rediseño",
    projectType: "Propuesta conceptual (proyecto personal)",
    thumbnailURL: "/musoc/thumbnail-1.webp",
    slides: [
      {
        title: "El problema",
        blocks: [
          {
            // text: "La compra de tiquetes en línea del sitio web de Musoc funciona (a veces), pero el paso de seleccionar los asientos es confuso y es propenso a errores. Acá algunos problemas y puntos de mejora:",
            items: [
              "Externo: en el sitio de Musoc, el paso de escoger asientos es confuso. Los bloques son tan pequeños que muchas veces el primer toque no los selecciona, y cuesta distinguir cuál asiento escogiste y cuáles están ocupados. La fecha aparece como 09/23/2026 (mes/día/año), un formato poco natural en Costa Rica.",
              "Interno: te deja con la duda y es frustrante. Tocás varias veces sin saber si funcionó, revisás de nuevo el mapa del bus y no terminás de confiar en que escogiste bien el asiento o la fecha. Una compra de 2 minutos se convierte en estrés.",
              "Filosófico: comprar un tiquete debería ser lo más fácil del viaje y del día. Nadie debería sentirse torpe por no poder usar un formulario ni resolver el problema de seleccionar o de comprar el tiquete cuando ya deporsí en su día a día podría destinar esos recursos escasoz a resolver los problemas de su vida o negocio o trabajo.",
              // 'Se pueden seleccionar asientos antes de elegir el horario y la fecha. Si luego ese asiento resulta ocupado, aparece como "seleccionado" y "ocupado" a la vez, y el error solo se detecta justo antes de pagar.',
              // "La fecha del viaje se muestra en formato mes/día/año (09/23/2026), poco natural en Costa Rica.",
            ],
          },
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
         {
        title: "El guía",
        blocks: [
          {
            text: "Lo noté como usuario: me tocó intentar seleccionar el mismo asiento varias veces desde el celular. Como desarrollador de sistemas para negocios, sé que cada paso confuso en una compra es un cliente que duda, se frustra o se va. Por eso lo tomé como ejercicio de rediseño.",
         
          },
        ],
      },
    

        {
        title: "El plan como solución",
        blocks: [
          {
            heading: "01 - Más grande, más fácil",
            image: "/musoc/solucion-seleccion-asientos.png",
            items: [
              "Asientos más grandes, cómodos de tocar con el dedo.",
              "Colores claros por estado: gris = disponible, verde = seleccionado, rojo = no disponible.",
              "Una leyenda visible arriba del mapa que explica cada color.",
              "Un contador que confirma cuántos asientos seleccionaste, sin tener que revisar el mapa otra vez."
            ],
          },
          {
            heading: "02 - Fechas sin pensar",
            image: "/musoc/solucion-formulario-paso-2.png",
            items: [
              'Fecha en lenguaje natural: "Viernes 25 de septiembre, 2026".',
              "Las fechas pasadas aparecen deshabilitadas, para que no puedas escoger un día que ya pasó."
            ],
          },
        ],
      },
    ],
  };

export default musoc;
