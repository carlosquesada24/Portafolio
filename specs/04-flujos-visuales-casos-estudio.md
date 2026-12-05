# SPEC 04 — Diseño visual de flujos en casos de estudio

> **Estado:** Aprobado
> **Depende de:** SPEC 03
> **Fecha:** 2026-12-05
> **Objetivo:** Rediseñar las tres slides de flujo de los casos 2 y 3 con una presentación responsive basada en las referencias móvil y escritorio, conservando el orden y el contenido completo de las capturas.

## Alcance

**Incluye:**

- Aplicar un diseño especializado a las tres slides de flujo existentes:
  - “¿Cómo la junta registra un movimiento financiero?” del proyecto 2.
  - “¿Cómo la junta elimina un movimiento financiero?” del proyecto 2.
  - “¿Cómo se crea una compra simple?” del proyecto 3.
- Usar como referencias visuales `app/references/design/Pantalla Detalle de caso de estudio - Mobile.png` y `app/references/design/Pantalla Detalle de caso de estudio - Desktop.png`.
- Presentar los pasos en una columna en móvil y en una cuadrícula de tres columnas en escritorio, manteniendo el orden y creando filas adicionales cuando hagan falta.
- Dar tratamiento visual específico tanto al contenedor del paso como a la presentación de su imagen.
- Conservar completas las imágenes existentes, sin recortarlas ni alterar su contenido.
- Agregar a `ProjectSlide` en `data.ts` un campo opcional `type` con el valor `"flow"` para identificar explícitamente las slides de flujo.
- Modificar el renderizado de `app/projects/[id]/page.tsx` y la presentación de imágenes de `app/projects/[id]/project-image.tsx` para aplicar el diseño solo a las slides identificadas como flujo.

**Fuera de alcance:**

- Rediseñar bloques narrativos u otras slides que no sean los tres flujos indicados.
- Cambiar títulos, textos, pasos, orden o imágenes del contenido existente.
- Modificar el encabezado, la información general o la navegación entre casos de estudio.
- Agregar nuevos flujos, casos de estudio o imágenes.
- Recortar, editar o reemplazar las capturas existentes.

## Modelo de datos

No se introduce un modelo nuevo. Se agrega un campo opcional a `ProjectSlide` en `data.ts`:

```ts
interface ProjectSlide {
  title: string;
  subtitle?: string;
  type?: "flow";
  blocks: ProjectBlock[];
}
```

Las tres slides incluidas en el alcance reciben `type: "flow"`. Sus pasos continúan usando los bloques existentes de `ProjectBlock`; no se agrega persistencia ni se cambia el contenido de dichos bloques.

## Plan de implementación

1. Agregar `type?: "flow"` a `ProjectSlide` en `data.ts` y marcar las tres slides indicadas. El sitio mantiene su renderizado actual mientras el nuevo campo todavía no se consume.
2. Actualizar `app/projects/[id]/page.tsx` para renderizar los bloques de las slides `type: "flow"` como pasos especializados: una columna en móvil y tres columnas en escritorio, respetando el orden de los pasos. Las demás slides conservan el renderizado actual.
3. Adaptar `app/projects/[id]/project-image.tsx` para presentar las capturas de los pasos en un marco vertical inspirado en las referencias, mostrando la imagen completa sin recortarla y manteniendo el fallback existente si no está disponible.

## Criterios de aceptación

- [ ] Las slides de registrar un movimiento financiero, eliminar un movimiento financiero y crear una compra simple tienen `type: "flow"`.
- [ ] En móvil, los pasos de cada flujo se muestran en una columna.
- [ ] En escritorio, los pasos de cada flujo se muestran en tres columnas y en el orden original, con filas adicionales cuando hagan falta.
- [ ] Cada paso recibe un tratamiento visual propio y su imagen se presenta dentro de un marco vertical.
- [ ] Las imágenes de los pasos se muestran completas, sin recortes ni cambios en su contenido.
- [ ] Los tres flujos se visualizan correctamente en `/projects/2` y `/projects/3` tanto en móvil como en escritorio.
- [ ] Las slides que no tienen `type: "flow"`, junto con el encabezado, la información general y la navegación de cada caso, conservan su presentación actual.
- [ ] `npx tsc --noEmit` termina correctamente.
- [ ] `npm run build` termina correctamente.

## Decisiones

- **Sí:** identificar las slides con `type: "flow"`; evita depender del texto de títulos o rótulos para decidir el diseño.
- **Sí:** mantener cada proceso dentro de su slide actual y presentar sus bloques como una secuencia visual de pasos.
- **Sí:** seguir la distribución responsive de las referencias: una columna en móvil y tres en escritorio.
- **Sí:** mostrar las capturas completas y sin alterar su contenido.
- **Sí:** limitar el cambio visual a las tres slides de flujo acordadas; no se rediseñan las demás secciones de los casos.
- **No:** inferir el tipo de flujo buscando títulos como “¿Cómo...?” o rótulos como “Paso 1”; el campo explícito es más estable ante cambios editoriales.
- **No:** convertir cada paso en una slide independiente; conservar el agrupamiento actual hace que el proceso siga siendo una unidad.
- **No:** modificar el contenido narrativo ni los recursos visuales existentes; esta especificación trata su presentación.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Las capturas pueden tener proporciones diferentes al marco vertical de las referencias. | Mostrar la imagen completa con ajuste de contención y comprobar visualmente los tres flujos en móvil y escritorio. |
| Un cambio al renderizado general podría alterar slides narrativas que no requieren el nuevo diseño. | Activar la presentación especializada únicamente cuando `type === "flow"` y verificar las rutas `/projects/2` y `/projects/3`. |

## Lo que **no** incluye esta especificación

- Rediseñar las slides narrativas o las secciones generales de los casos de estudio.
- Cambiar o reemplazar las capturas, sus textos o el orden de los pasos.
- Agregar nuevos procesos o modificar otros proyectos.
- Convertir cada paso de un proceso en una slide independiente.
