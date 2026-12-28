# SPEC 09 — Párrafos e imágenes múltiples por bloque

> **Estado:** Aprobado
> **Depende de:** SPEC 07
> **Fecha:** 2026-12-28
> **Objetivo:** Reemplazar `ProjectBlock.text` por un arreglo de párrafos y `ProjectBlock.image` por un arreglo de URLs de imágenes, migrando el contenido activo sin reescribirlo, para mostrar varios párrafos separados y un carrusel simple cuando haya más de una imagen.

## Alcance

**Incluye:**

- Cambiar `ProjectBlock` en `data/projects/types.ts`:
  - Eliminar `text?: string` y agregar `paragraphList: string[]`.
  - Eliminar `image?: string` y agregar `images: string[]`.
- Migrar todos los bloques activos de:
  - `data/projects/musoc.ts`
  - `data/projects/adi-baidambu.ts`
  - `data/projects/compras-internacionales.ts`
  - `data/projects/cpn-inventarios.ts`
- Conservar cada `text` existente como un único elemento de `paragraphList`, sin dividirlo ni modificar su redacción.
- Conservar cada `image` existente como un único elemento de `images`.
- Agregar `paragraphList: [""]` en los bloques activos que hoy no tienen texto y `images: []` en los que hoy no tienen imagen.
- Renderizar cada elemento no vacío de `paragraphList` como un `<p>` independiente, en el orden del arreglo.
- Renderizar `images` según su cantidad:
  - 0 imágenes: no mostrar nada.
  - 1 imagen: conservar el comportamiento actual de `ProjectImage`.
  - 2 o más imágenes: mostrar un carrusel simple.
- Crear el carrusel como componente cliente sin dependencias nuevas.
- Mantener el orden visual actual: `heading` → párrafos → `items` → imágenes.
- Conservar estilos, tipografía, layouts, contenido, IDs y comportamiento responsive actuales.

**Fuera de alcance:**

- Reescribir, corregir o dividir automáticamente los textos existentes.
- Intercalar imágenes entre párrafos o dentro de `items`.
- Agregar párrafos, imágenes, textos o recursos nuevos al contenido real.
- Cambiar `heading`, `items`, títulos, subtítulos, tipos de slide, metadatos o navegación.
- Rediseñar la página de detalle o la página principal.
- Modificar `lib/typography.ts`, `lib/slide-layouts.ts`, `app/globals.css` o `project-slide.tsx`.
- Migrar o activar bloques comentados ni el proyecto comentado de Human Capital and Advice en `data/projects/index.ts`.
- Agregar autoplay, miniaturas, lightbox, zoom, pantalla completa, gestos táctiles o animaciones al carrusel.
- Añadir dependencias, backend, CMS o tests automatizados.

## Modelo de datos

`ProjectBlock` queda así:

```ts
export interface ProjectBlock {
  heading?: string;
  paragraphList: string[];
  items?: string[];
  images: string[];
}
```

`paragraphList` e `images` son obligatorios en todos los bloques activos. `paragraphList` contiene párrafos en texto plano; `images` contiene URLs o rutas públicas de imágenes. No se admite contenido mixto dentro de `paragraphList` ni de `items`.

`ProjectSlide` y `PortfolioProject` no cambian.

### Reglas de migración

| Caso | Antes | Después |
| --- | --- | --- |
| Bloque con texto | `text: "..."` | `paragraphList: ["..."]` |
| Bloque sin texto | sin `text` | `paragraphList: [""]` |
| Bloque con imagen | `image: "/..."` | `images: ["/..."]` |
| Bloque sin imagen | sin `image` | `images: []` |

- El texto existente se copia exactamente, incluyendo tildes, comillas, signos y espacios finales. No se divide aunque contenga varias oraciones.
- Si un bloque tiene texto e imagen, ambos valores pasan a ser el único elemento de su respectivo arreglo.
- `heading` e `items` se conservan sin cambios.
- Los bloques y proyectos comentados no se migran.

Ejemplo abreviado:

```ts
// Antes
{
  heading: "02 - Más errores",
  text: "Se disparan las posibilidades de errores...",
  image: "/chinese-purchases-platform/Errores manuales, desvinculados los productos de los clientes.png",
}

// Después
{
  heading: "02 - Más errores",
  paragraphList: ["Se disparan las posibilidades de errores..."],
  images: ["/chinese-purchases-platform/Errores manuales, desvinculados los productos de los clientes.png"],
}
```

Bloque sin texto ni imagen:

```ts
{
  paragraphList: [""],
  images: [],
}
```

## Renderizado

### Párrafos

`SlideBlock` deja de leer `block.text`. Calcula los párrafos visibles y renderiza cada uno como hijo directo del contenedor flex del bloque:

```ts
const paragraphs = block.paragraphList.filter(
  (paragraph) => paragraph.trim() !== "",
);
```

- Cada párrafo visible usa el `<p>` y las clases actuales:
  `break-words dark:text-[#c7c7c7]` más `text[layout.blockText]`.
- El `gap-4` existente del contenedor del bloque separa los párrafos entre sí, sin agregar estilos nuevos.
- Se respeta el orden del arreglo: el índice 0 se muestra antes que el índice 1.
- `[]` y `[""]` no producen ningún `<p>` ni espacio vertical adicional.
- Los párrafos vacíos o con solo espacios se omiten.

### Imágenes

`SlideBlock` deja de leer `block.image`. Obtiene las imágenes válidas:

```ts
const images = block.images.filter((src) => src.trim() !== "");
```

- 0 imágenes válidas: no se renderiza nada en el espacio de imagen.
- 1 imagen válida: se renderiza `ProjectImage` con `alt={block.heading ?? slideTitle}` y `type={type}`, igual que hoy.
- 2 o más imágenes válidas: se renderiza `ProjectImageCarousel` dentro del mismo contenedor donde hoy se muestra la imagen.
- Se conserva el orden de `images`.
- Las imágenes no se intercalan con párrafos ni con `items`.

### Carrusel

Nuevo componente `app/projects/[id]/_components/project-image-carousel.tsx`:

```ts
type ProjectImageCarouselProps = {
  images: string[];
  alt: string;
  type?: SlideType;
};
```

Comportamiento:

- Componente cliente con estado local (`useState`); no requiere dependencias nuevas.
- Inicia en la imagen de índice 0.
- Muestra una sola imagen a la vez usando `ProjectImage`, por lo que conserva el ancho completo, la altura automática, la ausencia de recorte y el radio actual según `type`.
- Botones nativos “Imagen anterior” e “Imagen siguiente” debajo de la imagen, con `aria-label` claros y navegación circular: desde la última se vuelve a la primera y desde la primera se va a la última.
- Indicador visible de posición con formato `1 / N`, actualizado con `aria-live="polite"`.
- Cada imagen usa un `alt` que incluye el texto base (`block.heading ?? slideTitle`) y su posición dentro del carrusel.
- Sin autoplay ni transiciones obligatorias; los controles son accesibles por teclado y muestran foco visible.
- El contenedor se adapta a la proporción de la imagen activa sin recortarla ni generar scroll horizontal.

## Plan de implementación

1. Actualizar `ProjectBlock` en `data/projects/types.ts` con `paragraphList` e `images` obligatorios, eliminando `text` e `image`.
2. Migrar todos los bloques activos de los cuatro archivos de proyecto aplicando la tabla de migración. No tocar comentarios, textos, `heading`, `items` ni URLs existentes.
3. Actualizar `app/projects/[id]/_components/slide-block.tsx` para renderizar `paragraphList` como párrafos independientes y despachar `images` entre ningún recurso, `ProjectImage` o carrusel.
4. Crear `project-image-carousel.tsx` con navegación circular, indicador de posición y accesibilidad básica, reutilizando `ProjectImage`.
5. Verificar:
   - `npx tsc --noEmit` y `npm run build`.
   - `/projects/1`, `/projects/2`, `/projects/3` y `/projects/4` en 320, 375, 390, 640, 768, 1024 y 1440 px.
   - Con datos de prueba temporales, un bloque con varios párrafos y otro con varias imágenes; revertir esos datos antes de cerrar.

## Criterios de aceptación

- [ ] `ProjectBlock` expone `paragraphList: string[]` e `images: string[]`, y ya no tiene `text` ni `image`.
- [ ] Todos los bloques activos de los cuatro proyectos incluyen `paragraphList` e `images`.
- [ ] Cada `text` existente aparece como único elemento de `paragraphList`, con la redacción intacta.
- [ ] Cada `image` existente aparece como único elemento de `images`, con la ruta intacta.
- [ ] Los bloques sin texto usan `paragraphList: [""]`; los bloques sin imagen usan `images: []`.
- [ ] `heading` e `items` no cambian; los bloques comentados y el proyecto comentado de HCA no se migran ni se activan.
- [ ] `SlideBlock` ya no lee `block.text` ni `block.image`.
- [ ] Cada párrafo visible se renderiza como un `<p>` independiente, en orden del arreglo y con las clases actuales.
- [ ] Varios párrafos se ven separados por el `gap-4` existente del bloque.
- [ ] `[]`, `[""]` y párrafos con solo espacios no generan `<p>` ni espacio vacío.
- [ ] 0 imágenes no genera espacio de imagen; 1 imagen se ve igual que antes.
- [ ] Con 2 o más imágenes se muestra el carrusel, iniciando en la primera, con navegación circular, indicador `1 / N`, botones accesibles y sin autoplay.
- [ ] Las imágenes del carrusel respetan el orden del arreglo, se muestran completas y conservan los estilos actuales de `ProjectImage`.
- [ ] No hay imágenes intercaladas entre párrafos ni dentro de `items`.
- [ ] El carrusel es operable por teclado, muestra foco visible y no genera scroll horizontal en los anchos indicados.
- [ ] No se agregaron dependencias ni se modificaron estilos globales, tipografía o layouts.
- [ ] `npx tsc --noEmit` y `npm run build` terminan correctamente.

## Decisiones

- **Sí:** usar `paragraphList` como nombre del arreglo de párrafos, según lo elegido.
- **Sí:** hacer `paragraphList` e `images` obligatorios en todos los bloques activos; uniformiza los contenedores y deja visibles los espacios en blanco.
- **Sí:** usar `paragraphList: [""]` para bloques sin texto e `images: []` para bloques sin imagen.
- **Sí:** conservar cada texto existente en un solo elemento; evita cambiar la redacción o la apariencia actual y permite dividirlo manualmente después.
- **Sí:** omitir párrafos vacíos al renderizar; los placeholders `""` no deben producir espacios ni elementos vacíos.
- **Sí:** mantener el orden fijo `heading` → párrafos → `items` → imágenes; no se admite contenido mixto.
- **Sí:** reutilizar `ProjectImage` y crear un carrusel cliente pequeño con `useState`; una sola imagen conserva exactamente el comportamiento actual.
- **Sí:** carrusel manual con navegación circular e indicador de posición; no necesita autoplay ni dependencias externas.
- **No:** dividir o reescribir textos existentes automáticamente.
- **No:** agregar imágenes, párrafos o contenido nuevo al portafolio.
- **No:** rediseñar secciones, cambiar tipografía o tocar estilos globales.
- **No:** migrar contenido comentado ni activar proyectos inactivos.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Los placeholders `""` podrían renderizar `<p>` vacíos y crear espacios. | Filtrar párrafos vacíos o con solo espacios antes de renderizar y comprobar bloques sin texto. |
| La migración manual podría omitir un bloque y romper la obligatoriedad de los arrays. | TypeScript marcará los bloques sin `paragraphList` o `images`; ejecutar `npx tsc --noEmit` y revisar los cuatro archivos. |
| Cambiar la estructura de los párrafos podría alterar el aspecto de los textos actuales. | Mantener un solo `<p>` por cada texto existente y usar el mismo contenedor flex y las mismas clases; comparar las cuatro rutas antes y después. |
| El carrusel podría quedar sin probar con datos reales porque la migración inicial solo deja una imagen por bloque. | Usar datos de prueba temporales con 2 párrafos y 2 imágenes en un bloque `content` y uno `flow`, verificar y revertir antes de cerrar. |
| Imágenes de distintas proporciones podrían desbordar o recortarse en el carrusel. | Reutilizar `ProjectImage` con ancho 100 % y altura automática, sin recorte, y comprobar en móvil y escritorio. |
| El estado del carrusel podría complicar el componente o agregar peso innecesario. | Mantener el carrusel en un componente cliente aislado con `useState` y controles nativos, sin librerías externas. |

## Lo que **no** incluye esta especificación

- Reescribir, resumir o dividir los textos actuales.
- Agregar párrafos, imágenes o recursos nuevos.
- Diseñar un carrusel avanzado con autoplay, miniaturas, swipe, zoom, lightbox o animaciones.
- Cambiar el diseño general de las slides, la tipografía, los layouts o los estilos globales.
- Modificar el contenido comentado, activar proyectos inactivos o cambiar el orden de proyectos.
- Añadir dependencias, pruebas automatizadas o configuración nueva.
