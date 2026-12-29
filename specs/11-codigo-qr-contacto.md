# SPEC 11 — Código QR para compartir el portafolio en la sección de Contacto

> **Estado:** Aprobado
> **Depende de:** SPEC 10
> **Fecha:** 2026-12-29
> **Objetivo:** Añadir al final de la sección de Contacto del home un código QR que abra directamente `https://portafolio-pi-pied-12.vercel.app/`, con el texto “Para que lo compartas con alguien más” debajo.

## Alcance

**Incluye:**

- Regenerar `public/qr-main.svg` para que codifique exactamente `https://portafolio-pi-pied-12.vercel.app/`.
- Conservar el archivo como SVG estático, cuadrado, con fondo blanco y zona de silencio completa.
- Añadir un bloque `<figure>` al final de la sección de Contacto de `app/page.tsx`, después del botón de WhatsApp y antes del CTA de correo.
- Mostrar el QR centrado, dentro de un contenedor blanco con bordes redondeados.
- Mostrar debajo del QR la leyenda exacta “Para que lo compartas con alguien más”.
- Renderizar el QR con una etiqueta `<img>` nativa, con `alt` descriptivo, dimensiones explícitas y carga diferida.
- Mantener el QR legible y escaneable en modo claro y en modo oscuro.
- Verificar el tipado y la compilación de producción.

**Fuera de alcance:**

- Añadir el QR a la página de detalle de los casos de estudio o al CTA de correo.
- Modificar los textos, enlaces, estilos o estructura de la sección de Contacto existente más allá de añadir el bloque del QR.
- Sustituir el CTA de correo o cambiar su posición.
- Añadir un componente cliente, estado, efectos o JavaScript para generar el QR.
- Instalar dependencias o librerías de generación de QR.
- Hacer el QR clicable, descargable o imprimible.
- Añadir un logo, colores personalizados, sombras internas, animaciones o superposiciones al QR.
- Cambiar la tipografía global, los layouts, `lib/typography.ts` o `app/globals.css`.
- Modificar el enlace corto `https://qr.link/wBea0E`.

## Recurso QR

`public/qr-main.svg` ya existe en el repositorio, pero hoy no se usa en ninguna página y su contenido decodifica a `https://qr.link/wBea0E`, no a la URL directa del portafolio.

El archivo se reemplaza por un SVG generado con un generador de QR confiable; no se edita a mano.

Requisitos del nuevo SVG:

- El contenido codificado es exactamente `https://portafolio-pi-pied-12.vercel.app/`, incluyendo la barra final y sin parámetros adicionales.
- Usa nivel de corrección de errores medio (`M`).
- Incluye una zona de silencio de al menos 4 módulos alrededor del patrón.
- Usa módulos oscuros sobre fondo blanco opaco; no se invierte en modo oscuro.
- Es cuadrado, con `viewBox` completo y sin recortes.
- Conserva la ruta pública `/qr-main.svg`.

## Contenido y estilos

El bloque nuevo vive directamente en `app/page.tsx`; no se crea un componente ni un archivo de datos porque solo se usa una vez.

```tsx
<figure className="flex flex-col items-center gap-3">
  <div className="overflow-hidden rounded-2xl border border-[#302F2C]/10 bg-white p-2 shadow-sm dark:border-[#EFEDE3]/20">
    <img
      src="/qr-main.svg"
      alt="Código QR para abrir el portafolio de Carlos Quesada en https://portafolio-pi-pied-12.vercel.app/"
      width={176}
      height={176}
      loading="lazy"
      decoding="async"
      className="block h-40 w-40 sm:h-44 sm:w-44"
    />
  </div>
  <figcaption className="text-center text-sm leading-relaxed text-[#55534c] dark:text-[#c7c7c7]">
    Para que lo compartas con alguien más
  </figcaption>
</figure>
```

Detalles:

- El QR mide 160 px por lado en móvil y 176 px por lado desde `sm`.
- El contenedor exterior siempre es blanco, también en modo oscuro, para conservar el contraste y la zona de silencio.
- El borde y la sombra son decorativos; no reducen el área blanca del QR.
- La leyenda usa el texto exacto “Para que lo compartas con alguien más”, centrado debajo del QR y con el color atenuado de la paleta existente.
- El `alt` describe el destino del QR para lectores de pantalla.
- La imagen no es un enlace ni tiene interacción por teclado.
- Se usa `<img>` nativa en lugar de `next/image` porque el recurso ya es un SVG estático y no requiere optimización ni transformación.

## Ubicación

En `app/page.tsx`, el `<figure>` se añade como último hijo de la sección de Contacto:

```tsx
<section className="flex items-center justify-center flex-col gap-4 pb-8">
  <h2 className={text.sections.title}>Contacto</h2>
  <p>
    Correo:{" "}
    <a href="mailto:carlos.quesada.jobs@gmail.com">
      carlos.quesada.jobs@gmail.com
    </a>
  </p>
  <a
    href="https://wa.me/50684878116"
    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
  >
    Enviar mensaje por WhatsApp
  </a>
  {/* figure del QR */}
</section>
```

- El orden visual queda: título “Contacto” → correo → botón de WhatsApp → QR → leyenda.
- El `gap-4` existente separa el botón de WhatsApp del bloque del QR; el `gap-3` del `<figure>` separa el QR de su leyenda.
- El CTA de correo permanece como último bloque del home, fuera de la sección de Contacto.

## Plan de implementación

1. Generar un QR nuevo para `https://portafolio-pi-pied-12.vercel.app/` con corrección de errores `M` y zona de silencio de al menos 4 módulos, y reemplazar `public/qr-main.svg`.
2. Verificar que el SVG decodifica exactamente a `https://portafolio-pi-pied-12.vercel.app/` y que su `viewBox` incluye el patrón completo.
3. Añadir el `<figure>` con el QR y la leyenda al final de la sección de Contacto en `app/page.tsx`.
4. Ejecutar `npx tsc --noEmit` y `npm run build`.

## Criterios de aceptación

- [ ] `public/qr-main.svg` decodifica exactamente a `https://portafolio-pi-pied-12.vercel.app/`, incluyendo la barra final.
- [ ] El QR ya no apunta a `https://qr.link/wBea0E`.
- [ ] El QR usa corrección de errores `M`, fondo blanco y una zona de silencio completa de al menos 4 módulos.
- [ ] El QR aparece dentro de la sección de Contacto del home, después del botón de WhatsApp y antes del CTA de correo.
- [ ] Debajo del QR se muestra el texto exacto “Para que lo compartas con alguien más”.
- [ ] El QR está centrado, mide 160 px en móvil y 176 px desde `sm`, y no se deforma ni se recorta.
- [ ] En modo oscuro el QR conserva fondo blanco y módulos oscuros.
- [ ] Un teléfono puede escanear el QR desde la pantalla en móvil y escritorio, en tema claro y oscuro, y abre la URL directa del portafolio.
- [ ] El bloque usa `figure` y `figcaption`, y la imagen tiene un `alt` que menciona el destino.
- [ ] El QR no es clicable, no tiene animaciones y no requiere JavaScript cliente.
- [ ] No se añadieron dependencias ni se modificaron la sección de Contacto existente, el CTA de correo, la tipografía global o `app/globals.css`.
- [ ] La página no presenta scroll horizontal ni desplazamientos del QR entre 320 y 1440 px.
- [ ] `npx tsc --noEmit` y `npm run build` terminan correctamente.

## Decisiones

- **Sí:** codificar la URL directa del portafolio; el requisito es que el QR sea esa URL y no un enlace corto de terceros.
- **Sí:** reemplazar `public/qr-main.svg` conservando su ruta; evita dejar un recurso sin usar y no requiere cambios de configuración.
- **Sí:** usar un SVG estático generado una vez; no añade dependencias, peso de JavaScript ni peticiones externas en tiempo de ejecución.
- **Sí:** ubicar el bloque dentro de la sección de Contacto, después de WhatsApp; cumple “abajo en la sección de contacto” y lo mantiene separado del CTA.
- **Sí:** usar `<img>` nativa; el SVG ya está optimizado y así se evitan consideraciones del optimizador de imágenes para SVG.
- **Sí:** mantener el contenedor blanco también en modo oscuro; garantiza el contraste necesario para escanear.
- **Sí:** usar `figure` y `figcaption`; asocia semánticamente el QR con su leyenda visible.
- **No:** generar el QR en el navegador con una librería; no aporta valor para una URL fija y añade dependencia y código cliente.
- **No:** hacer el QR clicable ni descargable; no fue solicitado y la acción esperada es escanearlo.
- **No:** añadir el QR a los casos de estudio; la sección de Contacto solo existe en el home.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| El archivo anterior siga sirviéndose por caché o error de reemplazo | Verificar el contenido decodificado de `public/qr-main.svg` después de reemplazarlo y comprobar la página en una compilación nueva. |
| Invertir el QR en modo oscuro e impedir su lectura | Mantener el fondo blanco del SVG y del contenedor, y comprobar el escaneo en ambos temas. |
| Recortar la zona de silencio o mostrar el QR demasiado pequeño | Conservar el `viewBox` completo, no aplicar recortes y usar un tamaño mínimo de 160 px. |
| El QR se vea borroso por escalado | Renderizar el SVG a un tamaño basado en un `viewBox` amplio y verificar el escaneo en pantallas de distinta densidad. |
| El QR deje de corresponder a la URL si el sitio cambia de dominio | Documentar la URL codificada en este spec y en el `alt`; si cambia el dominio, regenerar el SVG. |

## Lo que **no** incluye esta especificación

- Añadir el QR en las páginas de detalle de los casos de estudio.
- Modificar la sección de Contacto existente o el CTA de correo.
- Generar el QR dinámicamente en tiempo de ejecución.
- Añadir dependencias, componentes cliente o JavaScript para el QR.
- Hacer el QR clicable, descargable, imprimible o personalizado con logo o colores.
- Añadir animaciones, analítica o seguimiento de escaneos.
- Cambiar la tipografía global, los estilos globales o la configuración de Next.js.
