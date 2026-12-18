import type { PortfolioProject } from "./types";

const adiBaidambu: PortfolioProject = {
    id: 2,
    title: "Correr detrás de la plata y del bus",
    client: "ADI Baidambú",
    description:
      "App web de transparencia comunal: finanzas claras y ubicación del bus en tiempo real para los vecinos de Baidambú.",
    category: "Software web",
    projectType: "Propuesta conceptual (proyecto personal)",
    thumbnailURL: "/adi-baidambu/thumbnail-2.webp",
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
            image: "/adi-baidambu/llegar-tarde-al-bus.png",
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
              "Ya tiene ciertas funcionalidades hechas aunque demasiado básicas",
              "Posee gráficos para ver la evolución de los ingresos y egresos (por separado) por período de 30 días solamente",
              "Está enfocados para ver cierta información lo más absurdamente posible",
            ],
          },
          {
            heading: "Debilidades",
            items: [
              "Queda corta la información que se muestra porque es muy básica y limitada, por ejemplo: categoría de transacción, a qué proyecto o meta está destinado, quién y cuándo lo cargó.",
              "Pensado para registrar datos y no para entender a mejor profundidad el negocio.",
              "La interfaz de usuario es accesible desde la computadora, no desde el celular",
              "No tiene la funcionalidad del bus, ni por mapa/GPS en tiempo real ni por mensajes de texto simples para saber cuándo llega el bus a la parada inicial y cuando parte.",
            ],
            image: "/adi-baidambu/Mockup desktop ADI CR.png",
          },
          {
            heading: "Puntos de mejora",
            items: [
              "Detallar más la información de las transacciones, que no sea un simple título, monto y tipo de transacción. Sino que se puedan asociar los proyectos o que tal vez se pueda ver incluso quién fue el que cargó la transacción, dónde fue, etcétera",
              "Será una interfaz visual accesible para ingresar desde el celular y no tener que verlo solo desde la computadora y poder consultar la información fácilmente desde una reunión presencialmente, además de más bonita",
              "Agregar más gráficos como: evolución de rentabilidad (ingresos menos egresos), Agregar más períodos como: 1 mes, 3 meses, 6 meses, 1 año, 2 años, 5 años y todo el tiempo.",
              "Agregar más filtros como: por título, por proyecto, por categoría, por tipo de transacción y por usuario que cargó la transacción.",
              "Agregar una paginación para evitar cargar todas las transacciones de un solo golpe."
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
  };

export default adiBaidambu;
