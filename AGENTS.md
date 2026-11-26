<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project notes

- This is a single Next.js App Router app: routes live in `app/`; portfolio project content and detail-page slides are centralized in root `data.ts`; public images are in `public/`.
- Use `npm run dev` for development, `npm run build` to verify a production build, and `npm run start` to serve that build. `npm run lint` is documented in the README but is not defined in `package.json`; typecheck with `npx tsc --noEmit`.
- The app has no backend. `package.json` is the source of truth for scripts and dependencies; there is no test script configured.
