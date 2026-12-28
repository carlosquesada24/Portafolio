import type { PortfolioProject } from "./types";

const musoc: PortfolioProject = {
    id: 4,
    title: "De fines de semana enteros a unos cuantos clicks",
    client: "CPN",
       description:
      "Control de inventarios sin ser experto en Excel ni tecnología",
    category: "Software web, rediseño",
    projectType: "Propuesta conceptual (proyecto personal)",
    thumbnailURL: "/musoc/thumbnail-2.webp",
    industry: "Inventarios, restaurante",
    slides: [
      {
        title: "El problema",
        
        blocks: [
          {
            paragraphList: ["El gerente general y el asistente destinaban 12 horas fijas en 2 días de fin de semana únicamente en el conteo de inventarios y en el control de los mismos (cálculo del inventario final del período) sin contar otras áreas en Excel. "],
            images: [],
            items: [
              "En la web de Musoc, el seleccionar los asientos a comprar es frustrante por 3 razones. Primero, los bloques son tan pequeños que muchas veces hay que tocarlos 3 veces o más con cierta fuerza y precisión para que se 'seleccionen' (hay que usar el dedo como un sniper). Segundo, cuesta distinguir cuál asiento escogiste y cuáles están ocupados porque la señalización no es suficientemente clara como para saber de un vistazo. Tercero, la fecha aparece como '09/23/2026' como: mes/día/año, un formato que fuerza más a gastar energía al pensar.",
              
                "Provoca frustración, tirar la toalla al intentarlo en línea; menospreciar el tiempo de las personas y tener que ir a comprarlo en el local presencial. Aumentando los costos para ambas partes, por un lado los clientes que se llevan la amarga experiencia, no recomiendan el lugar; por el otro lado el negocio aumentan los costos del marketing, las ventas, operativo. Sin contar que es muy probable que la gestión de la información interna sea igual o más compleja",
              "¿Para qué gastar energía mental en resolver un problema insignificante en vez de reservarlo para los realmente importantes? Problemas de su propio trabajo, negocio y vida",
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
            paragraphList: [""],
            images: ["/musoc/antes-selector-de-asientos-smartphone.png"],
            items: [
              "Los bloques de los asientos son muy pequeños y cuesta seleccionarlos desde el celular.",
              "No se distingue fácil qué asiento seleccionó el usuario y cuáles están ocupados.",
            ],
          },
          {
            heading: "02 - Fechas no tan fáciles de entender",
            paragraphList: [""],
            images: ["/musoc/antes-formulario-smartphone.png"],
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
            paragraphList: ["Lo noté como usuario cuando tenía que comprar el tiquete para ir a San José 2 días antes de mi vuelo a Estados Unidos, o sea iba con prisa. Como desarrollador de software, sé que cada paso confuso en una compra es un cliente que duda, se frustra o se va. Por eso lo tomé como ejercicio de rediseño"],
            images: [],
          },
        ],
      },
    

        {
        title: "El plan como solución",
        blocks: [
          {
            heading: "01 - Más grande, más fácil",
            paragraphList: [""],
            images: ["/musoc/solucion-seleccion-asientos.png"],
            items: [
              "Asientos más grandes, cómodos de tocar con el dedo.",
              "Colores claros por estado: gris = disponible, verde = seleccionado, rojo = no disponible.",
              "Una leyenda visible arriba del mapa que explica cada color.",
              "Un contador que confirma cuántos asientos seleccionaste, sin tener que revisar el mapa otra vez."
            ],
          },
          {
            heading: "02 - Fechas sin pensar",
            paragraphList: [""],
            images: ["/musoc/solucion-formulario-paso-2.png"],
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
