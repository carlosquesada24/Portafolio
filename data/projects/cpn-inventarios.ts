import type { PortfolioProject } from "./types";

const musoc: PortfolioProject = {
  id: 4,
  title: "De fines de semana enteros a unos cuantos clicks",
  client: "CPN",
  description: "Control de inventarios sin ser experto en Excel ni tecnología",
  category: "Software web, rediseño",
  projectType: "Propuesta conceptual (proyecto personal)",
  thumbnailURL: "/cpn-inventory/thumbnail-2.png",
  industry: "Inventarios, restaurante",
  slides: [
    {
      title: "El problema",

      blocks: [
        {
          paragraphList: [
            "El gerente general y el asistente destinaban 12 horas fijas en 2 días de fin de semana únicamente en el conteo de inventarios, cálculo del inventario final por período y calculo de platillos vendidos (sin contar otras áreas).",
            "¿Por qué? Por exceso de trabajo manual-mecánico (innecesario) en la gestión de la información",
            "Todo esto “copiando y pegando” en Excel, Word. En las opciones “gratis” o “baratas”",
            "",
            "",
            "",
            "Además, reestructuraban el Excel frecuentemente porque se les desordenaba mucho la información y se volvía inviable. Lo hacían al ver decenas de tutoriales de videos en YouTube del estilo: '¿Cómo crear el sistema inventarios en Excel?'",
            "Sin contar que el asistente está pendiente del WhatsApp por si el equipo de cocina le envíen los datos de los ingredientes que están bajos de stock (nombre y cantidad) para que él mismo lo rellene en el Excel y rellenar el stock al comprar la cantidad necesaria a los proveedor y no esperar a quedarse sin existencias. Porque obviamente eso provocaría menos ventas, ya que el cliente queda insatisfecho porque, por ejemplo, como no hay pescado, entonces no puede haber ceviche o no hay platillos relacionados a eso que hace falta. Lo hacen 1 vez fija cada domingo y cuando surja la emergencia",
          ],
          images: [],
          items: [],
        },
      ],
    },
    {
      title: "Puntos débiles, detalle uno por uno",
      blocks: [
        {
          heading: "01 - Conteo de ingresos y mermas",
          paragraphList: [
            "Contaba manualmente los ingresos de mercadería y las mermas en un Word (un archivo por cada mes y en cada archivo estaba separado por cuatro columnas generales, que cada una vendría siendo una semana de ese mismo mes.) listando cada una de los ingredientes “proteínas” en crudo.",
          ],
          images: [
            "/cpn-inventory/Conteo Inventarios CPN - mariscos - Word.png",
          ],
          items: [],
        },
        {
          heading: "02 - Calculo de platillos vendidos: ",
          paragraphList: [
            "Luego eso lo copiaba y pegaba manualmente el resultado de la resta en cada ingrediente de proteina correspondiente en el otro archivo, uno de conteo de platillos vendidos de “carnes” (cerdo, res y pollo) de Excel, donde: Se calcula la cantidad de los platillos de proteína vendidos por semana y con eso también se obtiene el cálculo de inventario final para la siguiente hoja de cálculo.",
            "Lo cual, para el cálculo de platillos vendidos, tenía cierto “truco” porque había que hacer una conversión entre ingredientes de proteínas y platillos de proteínas. Había que sacar la porción de la cantidad general del ingrediente de proteína a cada platillo vendido. Lo cual, por cierto, eso también era difícil.",
          ],
          images: [
            "/cpn-inventory/Inventarios CPN - Hoja conteo de mariscos - 2 porciones - Excel.png",
          ],
          items: [],
        },
        {
          heading: "03 - Calculo del inventario final",
          paragraphList: [
            "Calculo de inventario final: Se toma el inventario inicial, calculo de ingresos menos mermas, ventas del periodo y la resta para obtenerlo",
          ],
          images: [
            "/cpn-inventory/Inventarios CPN - Hoja de inventario de mariscos - Excel.png",
          ],
          items: [],
        },
      ],
    },
    {
      title: "El guía",
      blocks: [
        {
          paragraphList: [
            "Entiendo el desorden porque: #1 Me enseñaron que los archivos están muy complejos de comprender. #2 He tenido que revisar facturas en el Trabajo Comunal del colegio y es el mismo tipo de trabajo mecánico.",
            "Pero en este caso es peor porque urge constantemente.",
          ],
          images: [],
        },
      ],
    },

    {
      title: "¡Resto en construcción!",
      blocks: [
        {
          paragraphList: [""],
          images: [],
        },
      ],
    },
  ],
};

export default musoc;
