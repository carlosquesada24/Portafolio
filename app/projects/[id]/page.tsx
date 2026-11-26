"use client";
import portfolioProjects from "@/data";
import { useParams } from "next/navigation";
import React from "react";

const ProjectDetailPage = () => {
  const params = useParams();

  console.log(params);

  const project = portfolioProjects.find((p) => p.id === parseInt(params.id));

  return (
    <div className="">
      {/* <h1 className="text-2xl font-bold">Plataforma delivery</h1>
      <p>Compra de máquinas asiáticas de estética</p> */}

      {project?.slides.map((section, index) => (
        <div key={index} className="flex flex-col gap-4 my-24">
          <h2 className="text-3xl font-bold">{section.title}</h2>
          <h3 className="text-xl font-semibold">{section.subtitle}</h3>
          {section.blocks.map((block, blockIndex) => (
            <div key={blockIndex} className="flex flex-col gap-2">
              {block.heading && (
                <h4 className="text-md font-semibold">{block.heading}</h4>
              )}
              {block.text && <p>{block.text}</p>}
              {block.items && (
                <ul className="list-disc pl-5">
                  {block.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              )}
              {block.image && (
                <img
                  src={block.image}
                  alt={block.heading}
                  className="max-w-full h-auto"
                />
              )}
            </div>
          ))}
        </div>
      ))}

      {/* 
      <div className="flex flex-col gap-4 my-12">
        <h2 className="text-xl font-bold">Información general</h2>
        <p>Compras internacionales en un solo lugar</p>
        <p>
          Del chat al control de importaciones de máquinas estéticas asiáticas.
        </p>
        <p>Compras, pedidos y clientes desde el celular.</p>
        <p>Software web</p>
      </div>

      <div className="flex flex-col gap-4 mb-12">
        <h2 className="text-xl font-bold">Problemas</h2>
        <h3 className="text-lg font-semibold">
          Una comunidad que quiere saber qué pasa con su dinero
        </h3>
        <p>Junta directiva de la ADI</p>
        <ol>
          <li>
            Aumentar la confianza frente al pueblo al comunicar la información
            sobre las finanzas y los proyectos de forma clara y transparente
          </li>
          <li>
            Ordenar la información de las mismas áreas al simplificar y
            sistematizar para que no sea doloroso la gestión y poder tomar
            mejores decisiones
          </li>
        </ol>
        <p>Los vecinos de Baidambú</p>
        <ol>
          <li>
            Facilitar la toma del bus para evitar llegar tarde o alistarse en
            carreras al tener claridad consultando desde el celular por dónde va
            el bus y cuándo llega.
          </li>
          <li>Tener claridad en qué se destina el dinero de la comunidad.</li>
        </ol>
      </div>

      <div className="flex flex-col gap-4 mb-12">
        <h2 className="text-xl font-bold">Estudio de mercado</h2>
        <h3>Las apps del mercado no resuelven los problemas fácilmente</h3>

        <p className="font-semibold">Fortalezas</p>

        <p>Ya tiene ciertas funcionalidades hechas</p>
        <p>
          Está enfocados para ver cierta información lo más absurdamente posible
        </p>

        <p className="font-semibold">Debilidades</p>

        <p>Deja muchos datos importantes por fuera.</p>
        <p>
          La interfaz de usuario es accesible desde la computadora, no desde el
          celular
        </p>

        <p className="font-semibold">Puntos de mejora</p>
        <p>
          Detallar más la información de las transacciones, que no sea un simple
          título, monto y tipo de transacción. Sino que se puedan asociar los
          proyectos o que tal vez se pueda ver incluso quién fue el que cargó la
          transacción, dónde fue, etcétera
        </p>
        <p>
          Será una interfaz visual accesible para ingresar desde el celular y no
          tener que verlo solo desde la computadora y poder consultar la
          información fácilmente desde una reunión presencialmente, además de
          más bonita
        </p>
      </div>

      <div className="flex flex-col gap-4 mb-12">
        <h2 className="text-xl font-bold">
          ¿Qué incluye la primera versión del software como solución?
        </h2>
        <h3>Empezamos con lo esencial</h3>
        <p className="font-bold">¿Qué incluye?</p>
        <p className="font-semibold">Finanzas simples</p>
        <p>
          Registro de ingresos y egresos, con filtros por fecha, tipo y monto.
        </p>
        <p className="font-semibold">Detalle de cada movimiento</p>
        <p>
          Más allá de lo básico para poder ver la evolución y tener más control
          de quién hizo qué
        </p>
        <p className="font-semibold">Ubicación del bus por GPS</p>
        <p>Tanto ubicación en tiempo real y un mapa para poder visualizar</p>
        <p className="font-semibold">Diseño adaptable</p>
        <p>Funciona en teléfono y en computadora.</p>
        <p className="font-bold">¿Qué no incluye?</p>
        <p className="font-semibold">Extracción de montos automática</p>
        <p>Con base en la carga de facturas</p>
        <p className="font-semibold">Gestión de proyectos</p>
        <p>Con sus tareas relacionadas y porcentaje de progreso</p>
      </div>

      <div className="flex flex-col gap-4 mb-12">
        <h2 className="text-xl font-bold">
          ¿Cómo la junta registra un movimiento financiero?
        </h2>
        <h3>Son 4 pasos y se realizan en menos de un minuto</h3>
      </div> */}
    </div>
  );
};

export default ProjectDetailPage;
