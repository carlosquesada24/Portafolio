# SPEC 10 — CTA de correo reutilizable al final del home y de los casos de estudio

> **Estado:** Aprobado
> **Depende de:** SPEC 09
> **Fecha:** 2026-12-29
> **Objetivo:** Crear un componente de CTA reutilizable con título, descripción, campo de correo y botón, e instanciarlo con la misma apariencia al final del home y de cada caso de estudio, conservando la sección de Contacto existente.

## Alcance

**Incluye:**

- Crear `components/email-cta.tsx` con el componente cliente `EmailCta`.
- Aceptar como props `title` y `description` obligatorias, y `buttonLabel`, `placeholder` y `onSubmit` opcionales.
- Crear `data/cta.ts` con el copy compartido que consumen ambas páginas.
- Validar el correo en el cliente y mostrar estados de error, envío y confirmación local.
- Mostrar una tarjeta con borde sutil, título, descripción, etiqueta, input de correo y botón.
- Añadir el CTA al final de `app/page.tsx`, después de la sección de Contacto.
- Añadir el CTA al final de `app/projects/[id]/page.tsx`, después de `ProjectNav`.
- Verificar el tipado y la compilación de producción.

**Fuera de alcance:**

- Enviar correos reales, almacenar datos o añadir un backend.
- Añadir dependencias, librerías de formularios o de validación.
- Sustituir o modificar la sección de Contacto del home.
- Cambiar la navegación entre casos, las slides, la tipografía global o `app/globals.css`.
- Añadir animaciones o estados de carga con temporizadores artificiales.

## Componente

`components/email-cta.tsx`:

```ts
export type EmailCtaProps = {
  title: string;
  description: string;
  buttonLabel?: string;
  placeholder?: string;
  onSubmit?: (email: string) => void | Promise<void>;
};
```

- `buttonLabel` usa `"Aceptar"` por defecto y `placeholder` usa `"tu@correo.com"`.
- El componente controla su ancho, aspecto y espaciado interno; no recibe props de estilo ni variantes visuales.
- Es un componente cliente por su estado local (`useState`) y por manejar el evento `submit`.
- Valida el correo con una expresión regular simple y `noValidate`; el input conserva `type="email"`, `name="email"`, `autoComplete="email"`, `inputMode="email"` y `required`.
- Si el correo es inválido, muestra “Ingresa un correo electrónico válido.”, marca el input con `aria-invalid` y devuelve el foco al campo.
- Si es válido, ejecuta `onSubmit` cuando existe y luego limpia el campo y muestra “¡Gracias! Pronto me pondré en contacto contigo.”.
- Si `onSubmit` no se proporciona, no se hace ninguna petición de red ni se guarda el correo: la confirmación es local y sirve como vista previa de UI.
- Si `onSubmit` lanza un error, muestra “No pudimos procesar tu correo. Inténtalo de nuevo.” y devuelve el foco al campo.
- Mientras se procesa el envío, el input y el botón se deshabilitan y el botón muestra “Enviando…”.
- Al editar el campo después de un error o una confirmación, se limpia el mensaje y se vuelve al estado inicial.
- El mensaje de estado usa `aria-live="polite"` y `role="alert"` cuando es un error; la etiqueta, el input y el mensaje están asociados mediante `htmlFor`, `id` y `aria-describedby`.

## Copy y estilos

`data/cta.ts` exporta `emailCtaContent` con:

- **Título:** “¿Hablamos de tu próximo proyecto?”
- **Descripción:** “Déjame tu correo y me pondré en contacto contigo para conocer qué necesitas y cómo puedo ayudarte.”
- **Etiqueta:** “Correo electrónico”.
- **Placeholder:** `tu@correo.com`.
- **Botón:** “Aceptar”.

Estilos:

- Tarjeta `w-full min-w-0 rounded-2xl` con borde sutil y fondo claro translúcido; en modo oscuro usa fondo y borde adaptados.
- Título de 28 px en móvil y 30 px desde `sm`, en negrita; descripción de 16 px con `leading-relaxed` y color atenuado.
- En móvil, etiqueta, input, mensaje y botón se apilan; desde `sm`, input y botón comparten fila y el botón se alinea con el input.
- Input y botón de 48 px de alto; input `flex-1` con fondo claro, borde y foco visible; botón oscuro con texto claro, hover en el color de acento y foco visible.
- Colores de error solo para el borde y el texto de validación; el resto reutiliza la paleta existente.
- Se respeta `prefers-reduced-motion` en la transición de color del botón.

## Ubicación

- **Home:** `<EmailCta {...emailCtaContent} />` dentro de un contenedor con `pb-4 sm:pb-8`, después de la sección de Contacto. El `gap-24` existente separa Contacto del CTA.
- **Detalle:** `<EmailCta {...emailCtaContent} />` dentro de un contenedor con `mt-16 sm:mt-24`, después de `ProjectNav` y dentro del mismo ancho de columna del caso de estudio.
- Ambas páginas pasan el mismo copy y ningún prop de estilo, por lo que el componente se ve igual en los dos contextos.

## Plan de implementación

1. Crear `data/cta.ts` con el copy compartido.
2. Crear `components/email-cta.tsx` con API, estados, validación, accesibilidad y estilos responsive.
3. Instanciar el componente al final de `app/page.tsx` y `app/projects/[id]/page.tsx`.
4. Verificar ambas rutas en móvil y escritorio, la validación, los estados y la ausencia de peticiones de red.
5. Ejecutar `npx tsc --noEmit` y `npm run build`.

## Criterios de aceptación

- [x] Existe `components/email-cta.tsx` con `EmailCta` y `EmailCtaProps`.
- [x] `title` y `description` son props obligatorias y configurables; `buttonLabel`, `placeholder` y `onSubmit` son opcionales.
- [x] El componente puede instanciarse desde el home y desde el detalle sin props de estilo.
- [x] El CTA aparece al final del home, después de la sección de Contacto, que permanece intacta.
- [x] El CTA aparece al final de cada caso de estudio, después de `ProjectNav`.
- [x] El CTA muestra título, descripción, etiqueta, input de correo y botón.
- [x] Un correo vacío o inválido muestra el error y no limpia el campo.
- [x] Un correo válido muestra la confirmación local y limpia el campo.
- [x] Sin `onSubmit` no se realiza ninguna petición de red ni se persiste el correo.
- [x] El input y el botón se apilan en móvil y comparten fila desde `sm`, sin scroll horizontal.
- [x] Los controles son operables por teclado, tienen foco visible y mensajes accesibles.
- [x] `npx tsc --noEmit` y `npm run build` terminan correctamente.

## Decisiones

- **Sí:** dejar el envío real detrás de `onSubmit`; permite conectar un servicio después sin cambiar la UI.
- **Sí:** centralizar el copy en `data/cta.ts`; ambas páginas comparten textos y cualquiera puede sobrescribirlos con props.
- **Sí:** usar un componente cliente con validación y estados locales; no requiere dependencias ni backend.
- **Sí:** conservar la sección de Contacto del home y añadir el CTA como último bloque.
- **Sí:** usar `useId` para los IDs de accesibilidad; evita colisiones si el componente se instancia más de una vez.
- **No:** simular un envío con temporizadores ni con almacenamiento local.
- **No:** publicar el formulario como captación real mientras no se conecte `onSubmit`; la confirmación actual es solo una simulación de UI.

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| La confirmación local puede hacer creer al visitante que el correo se envió. | Mantener el envío real fuera de alcance y conectar `onSubmit` antes de publicar el formulario como captación. |
| El botón desalineado respecto al input cuando aparece un mensaje de error. | Alinear ambos en la parte superior de la fila desde `sm` y reservar el mensaje debajo del input. |
| Colores de error con poco contraste en modo oscuro. | Usar tonos específicos para claro y oscuro y comprobar el contraste en ambos temas. |
| IDs duplicados si el CTA se reutiliza varias veces. | Generar los IDs con `useId`. |
