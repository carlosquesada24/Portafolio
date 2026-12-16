import type { PortfolioProject } from "./types";

const musoc: PortfolioProject = {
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
  };

export default musoc;
