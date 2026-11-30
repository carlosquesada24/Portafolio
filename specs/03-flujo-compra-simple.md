# SPEC 03 — Imágenes del flujo de compra simple

> **Estado:** Aprobado
> **Depende de:** SPEC 02
> **Fecha:** 2026-11-30
> **Objetivo:** Agregar al detalle del proyecto 3 una diapositiva “¿Cómo se crea una compra simple?” con los cinco mockups y el wireframe del único flujo de compra disponible.

## Alcance

**Incluye:**

- Agregar una nueva diapositiva al proyecto con `id: 3` en `data.ts`, después de “Una plataforma interna, ampliable por etapas” y antes de “Una hoja de ruta propuesta por versiones”.
- Titular la diapositiva “¿Cómo se crea una compra simple?”.
- Publicar los cinco mockups existentes en `app/references/mockups-of-projects/plataforma compras asiatica/Mockups - Plataforma china Pedro - Crear compra simple/` y el wireframe existente en `app/references/information-project-detail/chinese-purchases-platform/`.
- Copiar los archivos sin alterarlos a `public/chinese-purchases-platform/flujo-1/`, conservando sus nombres originales:
  - `Crear compra - Paso 1.png`
  - `Crear compra - Paso 2.png`
  - `Crear compra - Paso 3.png`
  - `Crear compra - Paso 4.png`
  - `Crear compra - Paso 5.png`
  - `Flujo de usuario 1 wireframe.png`
- Mostrar los cinco mockups en orden de Paso 1 a Paso 5 y el wireframe al final.
- Asignar un rótulo a cada bloque: “Mockup 1” a “Mockup 5” en ese orden y “Wireframe” para el último recurso.
- Usar las imágenes tal como están, incluido el texto visible dentro de ellas.
- Usar la estructura `ProjectSlide` y `ProjectBlock` existente; cada recurso se agrega como un bloque con `heading` e `image`.

**Fuera de alcance:**

- Agregar otros flujos o imágenes de otros proyectos.
- Cambiar el contenido narrativo existente del proyecto 3, salvo la incorporación de la nueva diapositiva.
- Modificar otros registros de `portfolioProjects`.
- Rediseñar la página de detalle o cambiar `app/projects/[id]/page.tsx` y `app/projects/[id]/project-image.tsx`; el render actual ya muestra diapositivas y bloques con imágenes.
- Editar, recortar, anonimizar o transcribir el contenido de los archivos fuente.
- Implementar la plataforma de compras o cualquiera de sus funcionalidades.

## Modelo de datos

No se introduce un modelo nuevo. Se reutilizan `PortfolioProject`, `ProjectSlide` y `ProjectBlock` definidos en `data.ts`. La nueva diapositiva agrega seis bloques con rótulo y ruta pública de imagen; no requiere persistencia ni cambios de esquema.

## Plan de implementación

1. Copiar los cinco mockups y el wireframe indicados en el alcance a `public/chinese-purchases-platform/flujo-1/`, conservando sus nombres y contenido originales.
2. Agregar la diapositiva “¿Cómo se crea una compra simple?” al proyecto 3 en `data.ts`, después de la solución propuesta y antes de la hoja de ruta; añadir los seis bloques en el orden y con los rótulos especificados.

## Criterios de aceptación

- [ ] El proyecto con `id: 3` incluye la diapositiva “¿Cómo se crea una compra simple?” después de “Una plataforma interna, ampliable por etapas” y antes de “Una hoja de ruta propuesta por versiones”.
- [ ] Los cinco mockups y el wireframe están disponibles en `public/chinese-purchases-platform/flujo-1/` con sus nombres y contenido originales.
- [ ] La diapositiva muestra los cinco mockups en orden de Paso 1 a Paso 5, y muestra el wireframe después de todos ellos.
- [ ] Cada imagen tiene el rótulo acordado: “Mockup 1” a “Mockup 5” o “Wireframe”.
- [ ] Las seis imágenes cargan en la página de detalle `/projects/3` sin activar el fallback de imagen no disponible.
- [ ] Los demás registros de `portfolioProjects` permanecen sin cambios.
- [ ] `npx tsc --noEmit` y `npm run build` terminan correctamente.

## Decisiones

- **Sí:** agregar una diapositiva nueva al proyecto 3 y ubicarla entre la solución propuesta y la hoja de ruta; mantiene el flujo junto a la explicación de la solución.
- **Sí:** usar los cinco mockups de la carpeta `Mockups - Plataforma china Pedro - Crear compra simple` y el wireframe de la carpeta de referencias de detalle; publicarlos en una carpeta dedicada dentro de `public/`.
- **Sí:** conservar el contenido y los nombres originales de los archivos; el usuario decidió publicar las imágenes tal como están.
- **Sí:** mostrar los mockups en orden de Paso 1 a Paso 5 y el wireframe al final, cada uno con un rótulo breve.
- **Sí:** esta especificación actualiza la exclusión de publicación de imágenes de la SPEC 02 para estos seis recursos y acepta el texto de ejemplo visible en ellos. Las demás exclusiones de la SPEC 02 se mantienen.
- **No:** cambiar el componente de detalle o agregar un sistema de galería; la presentación actual ya admite bloques de imagen consecutivos.
- **No:** anonimizar los archivos ni crear contenido adicional para describir el flujo.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Las imágenes pueden mostrar nombres, identificadores u otros datos de ejemplo que también quedan visibles al publicarlas. | La publicación sin cambios es una decisión explícita; limitar la incorporación a los seis recursos acordados y no duplicar esos datos en texto adicional. |
| Los nombres fuente contienen espacios y los mockups y el wireframe están en carpetas de referencia distintas. | Conservar los nombres originales y verificar que las seis rutas públicas carguen en `/projects/3`. |

## Lo que **no** incluye esta especificación

- Agregar imágenes de otros proyectos o crear más flujos.
- Modificar la narrativa ya existente del caso de compras internacionales, fuera de añadir la nueva diapositiva.
- Alterar o anonimizar los seis recursos acordados.
- Cambiar los componentes de detalle o implementar funcionalidades de la plataforma.
