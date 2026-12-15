# SPEC 05 — Centrado responsive del detalle de casos de estudio

> **Estado:** Aprobado
> **Depende de:** SPEC 04
> **Fecha:** 2026-12-15
> **Objetivo:** Centrar el contenido de la página de detalle de cada caso de estudio en pantallas `md` (768 px) o superiores, incluidas las imágenes, manteniendo la alineación a la izquierda actual por debajo de `md`.

## Alcance

**Incluye:**

- Aplicar alineación centrada desde el breakpoint `md` de Tailwind (48 rem / 768 px) en la página `/projects/[id]`:
  - Título y descripción del encabezado del proyecto.
  - Etiquetas y valores de la sección de información general.
  - Subtítulos, títulos de sección, encabezados de bloque, párrafos y elementos de lista.
  - Imágenes de bloques narrativos y de pasos de flujo.
- Centrar horizontalmente los contenedores de contenido cuando su ancho sea menor que la columna disponible, no solo su texto.
- Centrar las imágenes respecto de la columna de contenido o de la tarjeta de paso, según corresponda, sin modificar su tamaño, recorte ni proporción.
- Mantener sin cambios la presentación en anchos inferiores a `md`, incluidos `sm` (640 px) y móvil: texto y elementos alineados a la izquierda.
- Usar como referencia visual `app/references/design/ui-centrada.png`.

**Fuera de alcance:**

- Cambiar textos, contenido, orden de bloques, imágenes o datos de `data.ts`.
- Modificar tamaños, alturas, recortes, bordes o proporciones de las imágenes.
- Cambiar tipografías, colores, espaciados, animaciones o la estructura responsive de columnas de los flujos.
- Centrar el enlace “Volver al portafolio” ni la navegación anterior/siguiente, que conservan su orientación actual.
- Rediseñar la página principal u otras rutas.

## Modelo de datos

No se introduce ningún cambio. Se reutilizan `PortfolioProject`, `ProjectSlide` y `ProjectBlock` de `data.ts` sin modificaciones.

## Plan de implementación

1. En `app/projects/[id]/page.tsx`, añadir clases condicionales `md:` para centrar el texto y los contenedores del encabezado, la información general, los títulos de sección y el contenido de cada bloque. No modificar las clases base que afectan a móvil y `sm`.
   - Los contenedores con ancho máximo, como el título principal, también deben centrarse como bloque (`mx-auto` o equivalente), no solo alinear su texto.
   - Las listas deben quedar centradas como bloque y con su texto centrado desde `md`, conservando sus viñetas junto al contenido.
2. En `app/projects/[id]/page.tsx` y `app/projects/[id]/project-image.tsx`, garantizar el centrado horizontal de las imágenes desde `md` en ambos contextos:
   - Bloques narrativos, cuyo contenedor interno usa `grid`.
   - Tarjetas de flujo, cuyo contenedor usa `flex`.
   - No depender de `self-center` dentro de un `grid`; usar centrado explícito en el eje horizontal (`justify-self-center`, `mx-auto` o un contenedor flexible con `justify-center`).
3. Verificar el resultado en todos los casos de estudio, con y sin flujo, en móvil, `sm`, `md`, `lg` y escritorio ancho, y ejecutar `npx tsc --noEmit` y `npm run build`.

## Criterios de aceptación

- [ ] En anchos de 768 px o más, el título y la descripción del proyecto quedan centrados respecto de la columna de contenido.
- [ ] En anchos de 768 px o más, las etiquetas y valores de información general quedan centrados en sus celdas.
- [ ] En anchos de 768 px o más, subtítulos, títulos de sección, encabezados de bloque, párrafos y elementos de lista quedan centrados.
- [ ] En anchos de 768 px o más, todas las imágenes de bloques narrativos y de flujos quedan centradas horizontalmente respecto de su columna o tarjeta.
- [ ] Las imágenes conservan su tamaño, proporción y contenido actuales.
- [ ] Los flujos mantienen su distribución actual de una columna por debajo de `lg` y tres columnas desde `lg`.
- [ ] En anchos inferiores a 768 px, incluidos móvil y `sm` (640 px), texto y elementos conservan la alineación a la izquierda actual.
- [ ] El enlace “Volver al portafolio” y la navegación anterior/siguiente mantienen su posición actual.
- [ ] No aparece desbordamiento horizontal ni recortes nuevos en los puntos de prueba de 640, 768, 1024 y 1440 px.
- [ ] No se modifica `data.ts` ni el contenido de las imágenes.
- [ ] `npx tsc --noEmit` y `npm run build` terminan correctamente.

## Decisiones

- **Sí:** usar `md` (768 px) como único umbral: por debajo se conserva el comportamiento actual y desde `md` se centra. Los anchos entre 640 y 767 px quedan dentro del comportamiento móvil/izquierda.
- **Sí:** centrar también los contenedores con ancho máximo, para evitar que el texto quede centrado dentro de una caja desplazada hacia la izquierda.
- **Sí:** centrar las imágenes de forma explícita en el eje horizontal; `self-center` en un `grid` no produce ese efecto.
- **Sí:** incluir encabezado, información general y todas las slides del caso de estudio dentro del centrado.
- **Sí:** conservar las dimensiones actuales de las imágenes; este cambio solo afecta su posición.
- **No:** centrar la navegación superior o inferior; son controles direccionales y deben conservar su orientación.
- **No:** introducir anchos máximos nuevos para párrafos o tarjetas; el alcance es de alineación y centrado, no de medida tipográfica.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Aplicar solo `text-center` deja descolocados los bloques con `max-w-*` o las imágenes dentro de `grid`. | Centrar también el contenedor y comprobar visualmente la simetría de los márgenes en `md` y `lg`. |
| Los bloques narrativos usan `grid` y las tarjetas de flujo usan `flex`; una solución para uno puede no funcionar en el otro. | Verificar imágenes en ambos tipos de slide y en ambos contextos. |
| Las listas centradas pueden perder legibilidad o separar las viñetas de su texto. | Centrar la lista como bloque y comprobar que cada viñeta permanece junto a su elemento. |
| Las imágenes de 600 px de alto y ancho automático pueden superar el ancho de una tarjeta de flujo. | No cambiar sus dimensiones en este spec; validar que el centrado no genere recortes nuevos y reportar cualquier desbordamiento preexistente. |

## Lo que **no** incluye esta especificación

- Cambiar el diseño de la página principal.
- Rehacer el diseño responsive de los flujos.
- Ajustar tamaños de imagen, tipografía o espaciados.
- Centrar la navegación entre casos o el enlace de regreso.
- Modificar contenido o recursos de `data.ts`.
