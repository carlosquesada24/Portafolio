# SPEC 02 — Completar el caso de la plataforma de compras internacionales

> **Estado:** Aprobado
> **Depende de:** SPEC 01
> **Fecha:** 2026-11-30
> **Objetivo:** Completar los metadatos y el contenido del proyecto 3 del portafolio con información pertinente de la plataforma de compras internacionales, basada en su documentación y en el texto único de sus imágenes.

## Alcance

**Incluye:**

- Completar `slides` del proyecto con `id: 3` en `data.ts`.
- Actualizar sus metadatos `client` y `projectType` para reflejar al cliente y el estado descritos en la documentación.
- Usar como fuentes `app/references/documentation-of-projects/Plataforma delivery, compra de maquinas asiáticas - documentacion 26-11-26.md` y las imágenes de `app/references/information-project-detail/chinese-purchases-platform/`.
- Organizar el contenido en una narrativa de caso de estudio que incluya el contexto del negocio, el problema, los hallazgos de benchmarking, las oportunidades y la solución propuesta.
- Transcribir la información textual única y pertinente de las imágenes, sin repetir contenido duplicado.
- Distinguir el estado documentado del proyecto y las funciones propuestas o planificadas.
- Omitir de los ejemplos publicados los nombres de clínicas y salones, números de orden, montos y fechas de ejemplo.

**Fuera de alcance:**

- Modificar el proyecto de Human Capital and Advice u otros registros de `portfolioProjects`.
- Cambiar el `id`, título, descripción, categoría o `thumbnailURL` del proyecto 3.
- Mostrar o copiar las imágenes a `public/`; el contenido útil de las imágenes se transcribe como texto.
- Modificar rutas, componentes, estilos o la interfaz de las páginas de detalle.
- Implementar la plataforma descrita en la documentación o cualquiera de sus funcionalidades.
- Presentar resultados finales, funcionalidades desplegadas o datos no respaldados por las fuentes.

## Modelo de datos

No se introduce un modelo nuevo. Se reutiliza `PortfolioProject`, `ProjectSlide` y `ProjectBlock` definidos en `data.ts`.

El registro del proyecto 3 conserva su estructura y su `id`. Los metadatos que se actualizan son:

```ts
client: "Pedro Medinila y sus socios",
projectType: "Proyecto en progreso · planificación inicial (pre-propuesta)",
```

El contenido narrativo se incorpora en `slides` mediante `title`, `subtitle` y bloques con `heading`, `text` e `items`. No se agregan rutas de imágenes para las imágenes fuente.

## Plan de implementación

1. Contrastar el registro actual del proyecto 3 con el documento fuente y las imágenes indicadas en el alcance; separar hechos, ideas futuras y texto repetido antes de incorporarlos.
2. Actualizar `client` y `projectType` del proyecto 3 en `data.ts`, y completar las slides con el contexto, problema y hallazgos de benchmarking respaldados por las fuentes.
3. Incorporar las oportunidades y la solución propuesta en slides adicionales; resumir la hoja de ruta por versiones como propuesta y no como funcionalidades ya disponibles.
4. Revisar que el contenido no incluya ejemplos de negocios, identificadores de orden, montos o fechas; verificar que no se hayan modificado otros proyectos y ejecutar `npx tsc --noEmit` y `npm run build`.

## Criterios de aceptación

- [ ] El proyecto con `id: 3` tiene `client: "Pedro Medinila y sus socios"`.
- [ ] El proyecto con `id: 3` tiene `projectType: "Proyecto en progreso · planificación inicial (pre-propuesta)"`.
- [ ] El proyecto 3 tiene slides con contenido sobre el contexto, el problema, el benchmarking, las oportunidades y la solución propuesta, basado en las fuentes especificadas.
- [ ] El contenido textual útil de las imágenes se incorpora una sola vez; se omiten duplicados y la imagen que solo aporta un encabezado sin contenido adicional.
- [ ] El estado y el avance registrados en la documentación, si se incluyen, se presentan como una captura del estado documentado y no como resultados finales.
- [ ] Las capacidades de versiones futuras se identifican como propuestas o planificación, no como funcionalidades implementadas.
- [ ] No se incluyen los nombres de clínicas o salones, números de orden, montos ni fechas de los ejemplos de las imágenes.
- [ ] No se agregan imágenes ni rutas de imagen nuevas al registro del proyecto.
- [ ] Los demás registros de `portfolioProjects`, incluido HCA, permanecen sin cambios.
- [ ] `npx tsc --noEmit` y `npm run build` terminan correctamente.

## Decisiones

- **Sí:** completar solo el proyecto 3. El contenido de HCA ya existe y queda fuera de este cambio.
- **Sí:** actualizar el cliente y el tipo de proyecto con los valores confirmados; conservar el resto de los metadatos actuales.
- **Sí:** hacer una transcripción fiel y curada. Se conserva el sentido de las fuentes, pero se excluyen notas internas, información repetida y material que no aporta al caso de estudio.
- **Sí:** incorporar ideas futuras diferenciándolas del estado actual, para no afirmar que están implementadas.
- **Sí:** transcribir información útil de las imágenes en lugar de publicar los archivos visuales.
- **No:** copiar cada imagen o cada sección de la documentación literalmente. Repetiría contenido y trasladaría al caso detalles operativos que no son necesarios para presentar el proyecto.
- **No:** incluir los datos específicos de los ejemplos de pedidos. No son necesarios para explicar el problema o la propuesta y se acordó omitirlos.
- **No:** cambiar rutas, componentes o imágenes existentes; el alcance es el contenido del registro en `data.ts`.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| La documentación combina hechos actuales, funciones futuras, notas y fragmentos repetidos. | Contrastar cada afirmación con su sección fuente, etiquetar las propuestas y excluir los duplicados o las notas internas. |
| Las fuentes contienen cronogramas y ejemplos que pueden ser tentativos o inconsistentes. | No presentar fechas de entrega ni ejemplos como hechos confirmados; describir las versiones como una hoja de ruta propuesta. |
| Parte del contenido de las imágenes ya aparece en el documento escrito. | Incorporar solo información única y pertinente de cada imagen. |

## Lo que **no** incluye esta especificación

- Completar o reescribir el caso de Human Capital and Advice.
- Publicar las imágenes fuente o crear nuevos recursos visuales.
- Implementar la plataforma de compras, su portal de clientes o cualquier funcionalidad descrita.
- Cambiar el diseño o el comportamiento de las páginas del portafolio.
- Presentar planes futuros, ejemplos o métricas tentativas como resultados logrados.
