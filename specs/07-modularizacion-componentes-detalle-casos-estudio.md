# SPEC 07 — Modularización, escala tipográfica y componentes del detalle de casos de estudio

> **Estado:** Aprobado
> **Depende de:** SPEC 06
> **Fecha:** 2026-12-16
> **Objetivo:** Separar en componentes el JSX de `/projects/[id]`, centralizar la escala tipográfica y los layouts por tipo de slide, y dividir los datos en un archivo por proyecto, conservando estilos, contenido y comportamiento actuales salvo las normalizaciones tipográficas exigidas.

## Alcance

**Incluye:**

- Crear `lib/typography.ts` con una escala tipográfica central (`text`) para títulos, párrafos, etiquetas y textos auxiliares del detalle.
- Crear `lib/slide-layouts.ts` con un mapa de layouts por tipo de slide (`content` y `flow`), de modo que los componentes no repitan ternarios por `type`.
- Separar el JSX de `app/projects/[id]/page.tsx` en componentes bajo `app/projects/[id]/_components/`:
  - `project-header.tsx`: título y descripción.
  - `project-meta.tsx`: cliente, categoría y tipo de proyecto.
  - `project-slide.tsx`: subtítulo, título y grilla de bloques.
  - `slide-block.tsx`: encabezado, texto, lista e imagen de cada bloque.
  - `project-nav.tsx`: navegación anterior/siguiente.
  - `project-image.tsx`: se mueve desde `app/projects/[id]/project-image.tsx` sin cambiar su presentación.
- Dejar `page.tsx` limitado a resolver el proyecto, el estado 404, la navegación adyacente y la composición de las piezas.
- Dividir `data.ts` en archivos por proyecto:
  - `data/projects/musoc.ts`
  - `data/projects/adi-baidambu.ts`
  - `data/projects/compras-internacionales.ts`
  - `data/projects/types.ts` con las interfaces compartidas.
  - `data/projects/index.ts` con el arreglo por defecto en el mismo orden actual.
- Cambiar el tipo de `ProjectSlide.type` de `"flow"` a `"content" | "flow"` (campo opcional), usando `"content"` por defecto cuando no se indique.
- Conservar las clases, estilos, estructura, textos, imágenes, orden de contenido, IDs de accesibilidad y comportamiento responsive actuales.
- Aplicar únicamente los cambios visuales derivados de la escala central:
  - `h3` unificado a `text-xl sm:text-2xl` para bloques normales y de flujo, eliminando el `text-3xl` que se encogía a `sm:text-2xl` y unificando el tamaño base de los encabezados narrativos.
  - Texto de bloques según el layout: `body` (`text-base sm:text-lg leading-relaxed`) en slides de contenido y `small` (`text-sm leading-relaxed text-[#55534c]`) en flujos, reemplazando el `text-[10px]` de los flujos y la herencia de la regla global `p`.
- Mantener sin cambios la página principal salvo la actualización de la ruta de importación de los datos.

**Fuera de alcance:**

- Rediseñar la página de detalle o la página principal.
- Cambiar textos, contenido, orden de bloques, imágenes o IDs de los proyectos.
- Alterar estilos fuera de los tokens tipográficos y del mapa de layouts definidos aquí.
- Añadir el tipo de slide `"comparison"` u otros tipos nuevos; solo se deja preparada la extensión mediante el mapa y la unión de tipos.
- Activar el proyecto comentado de Human Capital and Advice ni bloques comentados.
- Cambiar la animación, el estado vacío, el 404, el enlace “Volver al portafolio” o la navegación anterior/siguiente.
- Modificar `app/globals.css` o añadir dependencias.

## Modelo de datos

Se conservan `PortfolioProject`, `ProjectSlide` y `ProjectBlock`, trasladados a `data/projects/types.ts` y reexportados desde `data/projects/index.ts`. Se amplía el tipo de slide:

```ts
export type SlideType = "content" | "flow";

export interface ProjectSlide {
  title: string;
  subtitle?: string;
  type?: SlideType;
  blocks: ProjectBlock[];
}
```

Los tres proyectos activos se reparten en archivos individuales sin modificar sus datos. `data/projects/index.ts` exporta por defecto `[musoc, adiBaidambu, comprasInternacionales]` en el mismo orden actual, para conservar la página principal y la navegación anterior/siguiente.

`lib/typography.ts` define los tokens con cadenas de clases estáticas, incluyendo `dark:text-[#b5b5b5]` en `eyebrow` y los tokens adicionales necesarios para estilos existentes que no encajen en la escala base (por ejemplo, el valor de metadatos `text-lg sm:text-xl`). `lib/slide-layouts.ts` tipa sus claves con `SlideType` y `blockText` con las claves de `text`.

## Plan de implementación

1. Crear `lib/typography.ts` con los tokens `display`, `lead`, `eyebrow`, `h2`, `h3`, `body`, `small` y `label`, conservando las clases actuales y añadiendo los tokens faltantes sin alterar sus estilos.
2. Crear `lib/slide-layouts.ts` con las entradas `content` y `flow`, conservando `min-w-0`, los gaps responsive, los radios, paddings y los textos de bloque `body` y `small`.
3. Crear `data/projects/types.ts`, mover los datos activos a los tres archivos de proyecto y crear `data/projects/index.ts` con el orden actual. Eliminar `data.ts` y actualizar las importaciones de `app/page.tsx` y `app/projects/[id]/page.tsx`.
4. Crear los componentes de `_components/` y mover `project-image.tsx` a esa carpeta, ampliando su prop `type` a `SlideType`. Reemplazar en `page.tsx` el JSX de encabezado, metadatos, slides, bloques y navegación por la composición de componentes. Sustituir los ternarios por `type` por la consulta única a `slideLayouts` en `ProjectSlide` y el uso de `blockText`.
5. Verificar `/`, `/projects/1`, `/projects/2` y `/projects/3` en móvil, `sm`, `md`, `lg` y escritorio; comprobar que solo cambian los tamaños tipográficos documentados, que no hay scroll horizontal ni errores de imagen, y ejecutar `npx tsc --noEmit` y `npm run build`.

## Criterios de aceptación

- [ ] `lib/typography.ts` concentra la escala tipográfica y los componentes del detalle consumen sus tokens.
- [ ] La jerarquía tipográfica se cumple en todos los breakpoints: `h2 > h3 > body > small > label`, sin encabezados ni textos de contenido que se reduzcan al pasar a un breakpoint mayor.
- [ ] El `h3` de los flujos usa `text-xl sm:text-2xl` y ya no se achica en `sm`.
- [ ] El texto de los flujos usa `small` (`text-sm`) y no `text-[10px]`; el texto de bloques normales usa `body`.
- [ ] `lib/slide-layouts.ts` contiene los layouts de `content` y `flow`; no quedan ternarios repetidos por `type` en la página ni en los componentes.
- [ ] `page.tsx` queda reducido a la obtención del proyecto, el manejo de 404, la navegación y la composición de componentes.
- [ ] Existen `project-header`, `project-meta`, `project-slide`, `slide-block`, `project-nav` y `project-image` bajo `_components/`.
- [ ] Las clases existentes se conservan en tokens, layouts y componentes, incluyendo `min-w-0`, `gap-*`, `rounded-2xl`, `p-5 sm:p-6`, estilos de imagen, listas, `dark:text-[#b5b5b5]` y atributos `aria-*`.
- [ ] Fuera de las normalizaciones tipográficas documentadas, la apariencia de `/projects/[id]` es idéntica a la anterior en todos los breakpoints.
- [ ] Los datos están divididos en `data/projects/` con un archivo por proyecto y el índice exporta el arreglo en el orden `musoc`, `adi-baidambu`, `compras-internacionales`.
- [ ] El contenido, las imágenes, los IDs y las slides de los tres proyectos no cambian, y el proyecto comentado de HCA no se activa.
- [ ] `ProjectSlide.type` admite `"content" | "flow"` y las slides sin `type` se renderizan con el layout `content`.
- [ ] `/`, `/projects/1`, `/projects/2`, `/projects/3`, la página 404 y la navegación anterior/siguiente funcionan como antes.
- [ ] No aparece scroll horizontal en 320, 375, 390, 640, 768, 1024 y 1440 px.
- [ ] `npx tsc --noEmit` y `npm run build` terminan correctamente.

## Decisiones

- **Sí:** centralizar tipografía en `lib/typography.ts` y layouts en `lib/slide-layouts.ts`; elimina la repetición de clases y condicionales por tipo.
- **Sí:** separar la página en componentes bajo `_components/`; facilita entender y mantener el detalle sin tocar su presentación.
- **Sí:** dividir los datos en un archivo por proyecto y conservar el orden del arreglo; la página principal y la navegación siguen funcionando igual.
- **Sí:** aceptar las normalizaciones tipográficas derivadas de la escala (`h3` unificado y textos de bloque `body`/`small`); son necesarias para cumplir la regla de jerarquía solicitada y quedan limitadas a esos casos.
- **Sí:** conservar el resto de clases y estructura del DOM, incluidos los contenedores intermedios de listas e imágenes, para no introducir cambios visuales accidentales.
- **Sí:** dejar `type` opcional con valor por defecto `"content"`; evita obligar a anotar todas las slides existentes.
- **No:** rediseñar secciones, cambiar contenido o reordenar proyectos.
- **No:** introducir estilos nuevos fuera de los tokens o cambiar `globals.css`.
- **No:** implementar el tipo `"comparison"` todavía; el mapa queda preparado para añadirlo después.
- **No:** activar contenido comentado ni añadir funcionalidades ajenas al refactor.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| El requisito de no cambiar estilos entra en conflicto con la normalización tipográfica exigida. | Limitar los cambios visuales a los tokens y a los dos casos documentados; verificar el resto por comparación visual en todos los breakpoints. |
| La regla global `p` de `app/globals.css` puede alterar párrafos sin clase de tamaño. | Aplicar siempre un token con tamaño explícito a los párrafos de los componentes y verificar los tamaños calculados. |
| Tailwind v4 podría no detectar clases construidas dinámicamente. | Mantener las cadenas de clases completas y estáticas en `lib/typography.ts` y `lib/slide-layouts.ts`; comprobar los estilos en el build. |
| Al separar componentes se pueden perder clases de layout como `min-w-0` o los contenedores internos. | Conservar literalmente las clases y la estructura actuales; validar grillas, gaps y ausencia de scroll horizontal. |
| Eliminar `data.ts` puede romper importaciones existentes. | Actualizar todas las importaciones a `@/data/projects` y verificar con `npx tsc --noEmit` y `npm run build`. |
| Mover el proyecto a archivos individuales puede alterar el orden o el contenido. | Copiar los datos activos sin cambios y verificar el orden de proyectos y la navegación anterior/siguiente. |
| Mover `project-image.tsx` puede romper su importación o el tipo de `type`. | Actualizar la ruta de importación y tipar la prop con `SlideType`; comprobar las imágenes en los tres proyectos. |

## Lo que **no** incluye esta especificación

- Rediseñar la página principal o la página de detalle.
- Cambiar textos, recursos visuales, orden de contenido o proyectos activos.
- Añadir tipos de slide nuevos distintos de `content` y `flow`.
- Añadir dependencias, pruebas o configuración nueva.
- Modificar animaciones, estilos globales o comportamiento distinto del refactor descrito.
