# Personal web portfolio

Portafolio web simple y estático en el que hay un home que vendría siendo como la landing page y la vista de detalle de cada proyecto o caso de estudio.

La idea es que se vea muy bonito, con la UX/UI increíble, y que tengan animaciones y transiciones muy fluidas, que es una calidad premium. 

## Stack

- **Frontend**: Next.js 16 (App Router) + React 19 + TypeScript
- **Estilos**: Tailwind CSS v4
- **Backend**: None

## Requisitos

- Node.js >= 18
- npm (o tu package manager preferido)
- [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started)

## Configuración del proyecto

### 1. Instalar dependencias

```bash
npm install
```

## Levantar el proyecto

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Build de producción

```bash
npm run build
npm run start
```

### Linting y typecheck

```bash
npm run lint       # ESLint
npx tsc --noEmit   # TypeScript
```

## Estructura del proyecto

```
├── app/    
├── projects/                # Next.js App Router
├── components/             # Componentes reutilizables
├── references/design/   # Diseños de pantallas en figma del proyecto
├── references/example-screenshots/ # Capturas de pantalla de referencia
```

