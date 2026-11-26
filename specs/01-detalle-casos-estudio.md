# SPEC 01 — Diseño de páginas de casos de estudio

> **Estado:** Borrador
> **Depende de:** Ninguna
> **Fecha:** 2026-11-26
> **Objetivo:** Rediseñar la página de detalle para presentar cuatro casos de estudio con una narrativa visual coherente, basada en `data.ts` y en la documentación disponible.

## Alcance

**Incluye:**

- Rediseñar la ruta dinámica `/projects/[id]` para los cuatro casos de estudio del portafolio.
- Usar `app/references/design/Detalle de caso de estudio.png` como referencia visual: composición narrativa, título destacado, secciones claras y espacio generoso.
- Usar las fuentes de contenido según este mapa:
  - **Musoc:** datos existentes en `data.ts`; no hay documentación de proyecto disponible.
  - **ADI Baidambú:** `app/references/documentation-of-projects/ADI Baidambú - Finanzas, trayecto de bus - Documentación proyecto jueves 26-11-26.md` y datos existentes en `data.ts`.
  - **Plataforma Delivery / compras internacionales:** `app/references/documentation-of-projects/Plataforma delivery, compra de maquinas asiáticas - documentacion 26-11-26.md` y datos existentes en `data.ts`.
  - **Human Capital and Advice:** `app/references/documentation-of-projects/Human Capital and Advice - Portal clientes + plata - documentacion 26-11-26.md`; agregar este proyecto a `data.ts` con un ID único.
- Seleccionar de cada fuente el contenido pertinente para un caso de estudio; no trasladar al portafolio la funcionalidad completa de los productos documentados.
- Mantener la página adaptable a móvil y escritorio, con título, resumen, metadatos y contenido narrativo de cada caso.
- Reservar espacios visuales y mostrar un fallback cuidado cuando una imagen indicada en los datos no exista.
- Añadir un enlace al portafolio y navegación al caso anterior y siguiente según el orden de los proyectos; ocultar el control que no aplique en los extremos.
- Mostrar una página 404 con enlace al portafolio para IDs inválidos.
- Mantener el contenido en español y declarar correctamente el idioma del documento.
- Usar transiciones sutiles que respeten `prefers-reduced-motion`.

**Fuera de alcance:**

- Implementar los portales, autenticación, dashboards, finanzas, gestión de pedidos, oportunidades de empleo u otras funcionalidades descritas en los documentos de referencia.
- Crear contenido o resultados no respaldados por las fuentes disponibles.
- Crear o producir nuevas capturas, mockups o imágenes de los proyectos.
- Rediseñar la página principal o añadir una versión bilingüe.

## Modelo de datos

No se introduce un nuevo modelo. Se reutiliza la estructura actual de `portfolioProjects` en `data.ts`, incluidos `id`, `title`, `client`, `description`, `category`, `projectType`, `thumbnailURL` y `slides`. Se agrega el registro de Human Capital and Advice con un ID único y contenido basado en su documento.

La ruta de detalle debe admitir proyectos sin diapositivas y bloques cuyas imágenes aún no estén disponibles.

## Plan de implementación

1. Antes de modificar código, consultar las guías instaladas de Next.js 16 pertinentes a segmentos dinámicos, páginas no encontradas, metadatos e imágenes. Confirmar también las rutas de los recursos visuales referenciados.
2. Añadir Human Capital and Advice a `data.ts` usando la estructura existente y un ID único. Curar el contenido a partir de las secciones propias de HCA; excluir el fragmento inicial que parece copiado de ADI y no afirmar resultados que el documento no respalde.
3. Actualizar `app/projects/[id]/page.tsx` para presentar los cuatro proyectos y manejar IDs inválidos con una página 404. Mantener una presentación coherente para casos con contenido reducido o sin diapositivas.
4. Aplicar la composición responsive basada en la referencia y un fallback visual para las imágenes que falten, sin mostrar iconos de imagen rota.
5. Incorporar navegación anterior/siguiente, enlace al portafolio, transiciones accesibles y la declaración de idioma español en `app/layout.tsx`.

## Criterios de aceptación

- [ ] Los cuatro proyectos, incluido Human Capital and Advice, tienen una ruta de detalle funcional.
- [ ] El contenido de Musoc procede de `data.ts`; el de ADI, Plataforma Delivery y HCA toma en cuenta sus respectivos documentos y datos actuales.
- [ ] El detalle de HCA no presenta el fragmento de ADI copiado en su documento como contenido de HCA.
- [ ] No se presentan resultados, métricas o hechos que no estén respaldados por las fuentes disponibles.
- [ ] Cada detalle presenta título, resumen, metadatos y contenido disponible con jerarquía visual coherente.
- [ ] La página sigue la referencia visual y se adapta a móvil y escritorio sin desbordamiento horizontal.
- [ ] Las imágenes ausentes tienen un fallback visual y no muestran errores de carga como contenido roto.
- [ ] La navegación enlaza al portafolio y a los casos adyacentes; el control anterior o siguiente se oculta en cada extremo.
- [ ] Un ID inexistente muestra una página 404 con enlace al portafolio.
- [ ] Las transiciones respetan `prefers-reduced-motion`.
- [ ] El idioma del documento se declara como español.
- [ ] `npm run build` y `npx tsc --noEmit` terminan correctamente.

## Decisiones

- **Sí:** usar la referencia visual existente como dirección para la página de detalle; aporta una base concreta para la jerarquía y la composición.
- **Sí:** usar los documentos de ADI, Plataforma Delivery y HCA como fuentes de contenido, además de los datos existentes.
- **Sí:** usar `data.ts` como única fuente disponible para Musoc, ya que no hay documentación de ese proyecto.
- **Sí:** incorporar HCA como cuarto elemento de `portfolioProjects` para que la ruta dinámica pueda presentarlo junto con los demás casos.
- **Sí:** reutilizar la estructura actual de datos; evita mantener dos formatos de caso de estudio.
- **Sí:** usar placeholders para imágenes ausentes; los documentos y datos actuales hacen referencia a recursos que no están disponibles en `public/`.
- **No:** convertir las especificaciones funcionales de los productos en funcionalidades del portafolio; el alcance de esta especificación es presentar los casos.
- **No:** usar el fragmento copiado de ADI como relato de HCA ni inventar resultados para proyectos que están en progreso.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Algunas rutas de imagen no corresponden a archivos disponibles en `public/`. | Incorporar fallbacks visuales que conserven el espacio previsto y eviten imágenes rotas. |
| Los documentos de proyecto contienen secciones incompletas, notas y contenido que parece copiado entre proyectos. | Seleccionar las secciones pertinentes a cada caso y no presentar como hecho lo que la fuente no confirma. |
| La documentación de HCA indica que el proyecto sigue en progreso y no acredita resultados finales. | Presentar únicamente el trabajo y estado respaldados por el documento, sin atribuir métricas o resultados no documentados. |

## Lo que **no** incluye esta especificación

- Implementar las aplicaciones descritas en los documentos de proyecto.
- Crear contenido no disponible o inventar resultados finales.
- Crear recursos visuales nuevos para los casos.
- Rediseñar la página principal del portafolio.
- Añadir traducción al inglés.
