# SPEC 06 — Centrado mobile del detalle de casos de estudio

> **Estado:** Aprobado
> **Depende de:** SPEC 05
> **Fecha:** 2026-12-15
> **Objetivo:** Centrar todos los elementos de la página de detalle de cada caso de estudio también en anchos inferiores a `md` (768 px), incluidas las imágenes, conservando el centrado actual desde `md`.

## Alcance

**Incluye:**

- Llevar el centrado del SPEC 05 a todos los anchos inferiores a `md` (48 rem / 768 px) en `/projects/[id]`:
  - Base móvil (<640 px) y `sm` (640–767 px).
  - Título y descripción del encabezado del proyecto.
  - Etiquetas y valores de la sección de información general.
  - Subtítulos, títulos de sección, encabezados de bloque, párrafos y elementos de lista.
  - Imágenes de bloques narrativos y de pasos de flujo.
  - Mensaje de estado vacío cuando el proyecto no tiene slides.
- Centrar horizontalmente los contenedores de contenido cuando su ancho sea menor que la columna disponible, no solo su texto.
- Centrar las imágenes respecto de la columna de contenido o de la tarjeta de paso, según corresponda, sin modificar su tamaño, recorte ni proporción.
- Centrar las listas como bloque, manteniendo cada viñeta junto a su elemento y el texto centrado.
- Mantener sin cambios el centrado actual desde `md` y la presentación en escritorio.
- Usar como referencia visual `app/references/design/ui-centrada.png` para la composición centrada.

**Fuera de alcance:**

- Cambiar textos, contenido, orden de bloques, imágenes o datos de `data.ts`.
- Modificar tamaños, alturas, recortes, bordes o proporciones de las imágenes.
- Cambiar tipografías, colores, espaciados, animaciones o la estructura responsive de columnas de los flujos.
- Centrar el enlace “Volver al portafolio” ni la navegación anterior/siguiente, que conservan su orientación actual.
- Rediseñar la página principal u otras rutas.
- Introducir anchos máximos nuevos para párrafos o tarjetas.
- Alterar el comportamiento ya aprobado del SPEC 05 en `md` y superiores.

## Modelo de datos

No se introduce ningún cambio. Se reutilizan `PortfolioProject`, `ProjectSlide` y `ProjectBlock` de `data.ts` sin modificaciones.

## Plan de implementación

1. En `app/projects/[id]/page.tsx`, aplicar el centrado desde las clases base para que cubra todos los anchos inferiores a `md` en el encabezado, la información general, los títulos de sección, los encabezados y párrafos de cada bloque y el mensaje de estado vacío. No modificar tamaños, espaciados ni la estructura de columnas; el resultado desde `md` debe permanecer idéntico al actual.
   - Incluir el centrado horizontal de contenedores con ancho máximo, como el `h1`, no solo `text-center`.
   - Centrar las listas como bloque (`mx-auto w-fit`) con texto centrado y viñetas junto a cada elemento. No usar `list-inside` para lograr el centrado.
2. En `app/projects/[id]/page.tsx` y `app/projects/[id]/project-image.tsx`, garantizar el centrado horizontal de las imágenes también por debajo de `md` en ambos contextos:
   - Bloques narrativos, cuyo contenedor interno usa `grid`: usar centrado explícito en el eje horizontal (`justify-self-center`, `mx-auto` o un contenedor flexible con `justify-center`), sin depender solo de `self-center`.
   - Tarjetas de flujo, cuyo contenedor usa `flex`: centrar el envoltorio de la imagen y la imagen respecto de la tarjeta.
   - Mantener `height: 600px`, `width: auto`, contenido y proporción actuales; no añadir `max-width`.
3. Verificar el resultado en los casos de estudio con y sin flujo en móvil base, `sm`, `md`, `lg` y escritorio ancho. Ejecutar `npx tsc --noEmit` y `npm run build`.

## Criterios de aceptación

- [ ] En anchos inferiores a 768 px, incluidos móvil base y `sm` (640–767 px), el título y la descripción del proyecto quedan centrados respecto de la columna de contenido.
- [ ] En anchos inferiores a 768 px, las etiquetas y valores de información general quedan centrados en sus celdas.
- [ ] En anchos inferiores a 768 px, subtítulos, títulos de sección, encabezados de bloque y párrafos quedan centrados.
- [ ] En anchos inferiores a 768 px, las listas quedan centradas como bloque y cada viñeta permanece junto a su elemento, sin usar `list-inside`.
- [ ] En anchos inferiores a 768 px, todas las imágenes de bloques narrativos y de flujos quedan centradas horizontalmente respecto de su columna o tarjeta.
- [ ] Las imágenes conservan su tamaño, proporción y contenido actuales, sin `max-width` nuevo.
- [ ] Los flujos mantienen su distribución actual de una columna por debajo de `lg` y tres columnas desde `lg`.
- [ ] Desde 768 px, la presentación centrada del SPEC 05 permanece sin cambios.
- [ ] El enlace “Volver al portafolio” y la navegación anterior/siguiente mantienen su posición actual.
- [ ] No aparece scroll horizontal en el documento en 320, 375, 390, 640, 767, 768, 1024 y 1440 px.
- [ ] Las imágenes que exceden el ancho de la columna móvil se reportan como desbordamiento preexistente y no se redimensionan; las que caben no presentan recortes nuevos y quedan con márgenes simétricos.
- [ ] No se modifica `data.ts` ni el contenido de las imágenes.
- [ ] `npx tsc --noEmit` y `npm run build` terminan correctamente.

## Decisiones

- **Sí:** centrar en todos los anchos inferiores a `md`, incluidos base y `sm` (640–767 px); es el complemento exacto de SPEC 05 y deja todo el contenido centrado en cualquier ancho.
- **Sí:** aplicar el mismo alcance de elementos que SPEC 05: encabezado, información general, títulos, bloques, listas e imágenes, más el mensaje de estado vacío.
- **Sí:** centrar como bloque los contenedores con ancho máximo, no solo su texto, para evitar cajas desplazadas.
- **Sí:** centrar las imágenes de forma explícita en el eje horizontal; `self-center` dentro de un `grid` no garantiza el centrado horizontal.
- **Sí:** centrar las listas como bloque y mantener cada viñeta junto a su elemento, conservando la legibilidad.
- **Sí:** conservar las dimensiones actuales de las imágenes; este cambio solo afecta su posición.
- **Sí:** mantener desde `md` el comportamiento ya aprobado en SPEC 05 sin cambios visuales.
- **No:** redimensionar imágenes ni añadir `max-width` en móvil.
- **No:** usar `list-inside` para centrar listas; coloca la viñeta dentro del flujo del texto.
- **No:** centrar el enlace “Volver al portafolio” ni la navegación anterior/siguiente; son controles direccionales.
- **No:** introducir anchos máximos nuevos para párrafos o tarjetas; el alcance es de alineación y centrado.
- **No:** modificar `data.ts`, textos, contenido, orden de bloques o recursos de imagen.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Las imágenes usan `height: 600px` y `width: auto`, por lo que algunas pueden superar el ancho de la columna móvil. | No cambiar sus dimensiones; validar en móvil qué imágenes desbordan, reportarlas como preexistentes y comprobar que el centrado no introduce scroll horizontal en el documento. |
| Centrar un contenedor `grid` solo con `self-center` deja la imagen alineada a la izquierda. | Usar `justify-self-center`, `mx-auto` o un contenedor flexible con `justify-center`, y verificar bloques narrativos y tarjetas de flujo. |
| Centrar listas con `list-inside` separa la viñeta del texto o cambia el aspecto de cada elemento. | Centrar la lista como bloque con `mx-auto w-fit` y `text-center`, manteniendo `list-disc` y la viñeta junto al texto. |
| El árbol de trabajo contiene un cambio sin commitear que añade `list-inside` a los `<li>` en `app/projects/[id]/page.tsx`. | Revisarlo al implementar el paso 1 y ajustarlo para cumplir la decisión de mantener la viñeta junto al texto. |
| Cambiar las clases base podría alterar también `md` y superiores. | Conservar o simplificar las clases `md:` solo si el resultado desde 768 px sigue siendo visualmente idéntico. |

## Lo que **no** incluye esta especificación

- Cambiar el diseño de la página principal.
- Rehacer el diseño responsive de los flujos.
- Ajustar tamaños de imagen, tipografía o espaciados.
- Centrar la navegación entre casos o el enlace de regreso.
- Modificar contenido o recursos de `data.ts`.
- Redimensionar o recortar imágenes para que quepan en móvil.
- Implementar funcionalidades distintas del centrado mobile del detalle.
