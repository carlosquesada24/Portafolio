import type { PortfolioProject } from "./types";

const adiBaidambu: PortfolioProject = {
  id: 2,
  title: "Correr detrás de la plata y del bus",
  client: "ADI Baidambú",
  description: "Finanzas simples, claras y tomar a tiempo el bus con una app",
  category: "Software web",
  projectType: "Propuesta conceptual (proyecto personal)",
  thumbnailURL: "/adi-baidambu/thumbnail-6.jpeg",
  industry: "Finanzas",
  slides: [
    {
      title: "Los problemas",
      subtitle: "Miembros de la junta",

      blocks: [
        {
          paragraphList: [
            "Los miembros de la junta les cuesta tener claridad en los números financieros porque están desordenados entre el mar de información en múltiples lugares:  facturas físicas, en correo, descargadas en la computadora, descargadas en el celular, las perdidas, las dañadas; archivo de Excel, notas de cuaderno, mensajes del chat del grupo de WhatsApp. Eso lo juega en contra porque:",
            "Primero, es más difícil tomar decisiones, darle luz verde o apagar proyectos prometedores porque falta o hay exceso de presupuesto financiero (hasta que chocan con pared).",
            "Segundo, cuesta obtener más financiación con entidades bancarias, ciudadanos y proyectos de ley porque no transmiten confianza ya que no proyectan las finanzas transparentes y accesibles para los demás.",
            "Tercero, no poder destinar suficiente tiempo en familia por tener que trabajar después de la jornada laboral en buscar facturas, escribirlos en un cuaderno y un Excel, verificar y analizar por qué no cuadran los números.",
          ],
          images: ["/adi-baidambu/caos vs orden en finanzas.svg"],
        },
      ],
    },
    {
      title: "Los problemas",
      subtitle: "Ciudadanos del barrio",
      blocks: [
        {
          paragraphList: [
            "Es pan de cada día que el bus pase a una hora distinta a la que debería, entre 10 minutos antes o después. Lo que provoca el tener que alistarse en carreras o el perder el bus y tener que tomar otro 30 minutos, 1 hora o hasta 2 horas después",
            "La empresa del bus no actualiza los horarios de los buses, sobre todo porque en estos casos, son detalles muy pequeños e imposibles de controlar como: si hay o no hay presa, si el chofer del bus duró un poco más yendo al baño o almorzando…",
            "Es frustrante el tener que alistarse en carreras, perder el bus y atrasarse 1-2 horas o más para ir a hacer mandados, una cita en el hospital (que son difíciles de obtener una), etc",
            "¿Por qué aguantar un pésimo servicio al cliente, incluso si el ciudadano paga sus impuestos? ",
          ],
          images: ["/adi-baidambu/llegar-tarde-al-bus.png"],
        },
      ],
    },
    {
      title: "El guia",
      subtitle: "ADI Baidambú",
      blocks: [
        {
          paragraphList: [
            "Ni las apps de finanzas del mercado ni las enfocadas para asociaciones resuelven lo básico, pero se quedan cortas cuando se trata de englobar y vincular las áreas de: finanzas, proyectos y reportes por períodos. Ahí entra mi perfil ya que soy desarrollador de software con formación técnica en contabilidad",
          ],
          images: [],
        },
      ],
    },
    // {
    //   title: "Las apps del mercado no resuelven los problemas fácilmente",
    //   subtitle: "Adi CR",
    //   blocks: [
    //     {
    //       heading: "Fortalezas",
    //       items: [
    //         "Ya tiene ciertas funcionalidades hechas aunque demasiado básicas",
    //         "Posee gráficos para ver la evolución de los ingresos y egresos (por separado) por período de 30 días solamente",
    //         "Está enfocados para ver cierta información lo más absurdamente posible",
    //       ],
    //     },
    //     {
    //       heading: "Debilidades",
    //       items: [
    //         "Queda corta la información que se muestra porque es muy básica y limitada, por ejemplo: categoría de transacción, a qué proyecto o meta está destinado, quién y cuándo lo cargó.",
    //         "Pensado para registrar datos y no para entender a mejor profundidad el negocio.",
    //         "La interfaz de usuario es accesible desde la computadora, no desde el celular",
    //         "No tiene la funcionalidad del bus, ni por mapa/GPS en tiempo real ni por mensajes de texto simples para saber cuándo llega el bus a la parada inicial y cuando parte.",
    //       ],
    //       image: "/adi-baidambu/Mockup desktop ADI CR.png",
    //     },
    //     {
    //       heading: "Puntos de mejora",
    //       items: [
    //         "Detallar más la información de las transacciones, que no sea un simple título, monto y tipo de transacción. Sino que se puedan asociar los proyectos o que tal vez se pueda ver incluso quién fue el que cargó la transacción, dónde fue, etcétera",
    //         "Será una interfaz visual accesible para ingresar desde el celular y no tener que verlo solo desde la computadora y poder consultar la información fácilmente desde una reunión presencialmente, además de más bonita",
    //         "Agregar más gráficos como: evolución de rentabilidad (ingresos menos egresos), Agregar más períodos como: 1 mes, 3 meses, 6 meses, 1 año, 2 años, 5 años y todo el tiempo.",
    //         "Agregar más filtros como: por título, por proyecto, por categoría, por tipo de transacción y por usuario que cargó la transacción.",
    //         "Agregar una paginación para evitar cargar todas las transacciones de un solo golpe."
    //       ],
    //     },
    //   ],
    // },
    {
      title:
        "El plan: ¿Qué incluye la primera versión del software como solución?",
      subtitle: "Empezar por lo esencial",
      blocks: [
        {
          heading: "Incluye",
          paragraphList: [
            "- Finanzas simples: Registro de ingresos y egresos, con filtros por fecha, tipo y monto.",
            "- Detalle de cada movimiento: Más allá del básico (titulo, monto y categoría). Esto para poder ver la evolución y tener más control de quién hizo qué",
            "- Ubicación del bus por GPS: tanto ubicación en tiempo real y un mapa para poder visualizar",
            "- Diseño adaptable: funciona en teléfono y en computadora.",
          ],
          images: [],
        },
        {
          heading: "No incluye (por ahora)",
          paragraphList: [
            "- Extracción de montos automática: con base en la carga de facturas",
            "- Gestión de proyectos: con sus tareas relacionadas y porcentaje de progreso",
            "- Carga de comprobantes: como documentos",
            "- Gráficos y reportes: de la situación actual como de la evolución en el tiempo",
          ],
          images: [],
        },
      ],
    },
    {
      title: "Registrar un movimiento: 4 pasos, menos de un minuto",
      subtitle: "Así de fácil es usarla",
      type: "flow",
      blocks: [
        {
          heading: "Paso 1",
          paragraphList: [
            "Clickear el botón “Agregar” debajo de “Todos los movimientos”",
          ],
          images: ["/adi-baidambu/registrar-paso-1.png"],
        },
        {
          heading: "Paso 2",
          paragraphList: ["Ingresar los datos principales"],
          images: ["/adi-baidambu/registrar-paso-2.png"],
        },
        {
          heading: "Paso 3",
          paragraphList: ["Ingresar los datos detalles"],
          images: ["/adi-baidambu/registrar-paso-3.png"],
        },
        {
          heading: "Paso 4",
          paragraphList: [
            "Ingresar los datos de trazabilidad (no son obligatorios llenarlos de una vez)",
          ],
          images: ["/adi-baidambu/registrar-paso-4.png"],
        },
        {
          heading: "Listo",
          paragraphList: [
            "La nueva transacción aparece y los montos fueron actualizados",
          ],
          images: ["/adi-baidambu/registrar-listo.png"],
        },
      ],
    },
    {
      title: "Eliminar un movimiento: 4 pasos, menos de un minuto",
      // subtitle: "Son 4 pasos y se realizan en menos de un minuto",
      type: "flow",
      blocks: [
        {
          heading: "Paso 1",
          paragraphList: ["Clickear la tarjeta de la transacción a eliminar"],
          images: ["/adi-baidambu/eliminar-paso-1.png"],
        },
        {
          heading: "Paso 2",
          paragraphList: ["Clickear el botón rojo “Eliminar” de abajo"],
          images: ["/adi-baidambu/eliminar-paso-2.png"],
        },
        {
          heading: "Paso 3",
          paragraphList: ["Clickear el botón rojo para confirmar de abajo"],
          images: ["/adi-baidambu/eliminar-paso-3.png"],
        },
        {
          heading: "Paso 4",
          paragraphList: ["Esperar un segundo la redirección automática"],
          images: ["/adi-baidambu/eliminar-paso-4.png"],
        },
        {
          heading: "Listo",
          paragraphList: [
            "La tarjeta no aparece y los montos fueron actualizados",
          ],
          images: ["/adi-baidambu/eliminar-listo.png"],
        },
      ],
    },
  ],
};

export default adiBaidambu;
