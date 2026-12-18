# AGENTS.md

## Repo layout
- `web/`: Next.js 16 (App Router) frontend. React 19, TypeScript (`strict`), Tailwind v4, shadcn (`components.json`, style `base-nova`, icons `lucide`).
- `api/`: Express 5 ESM API (`"type": "module"`). Entry: `api/src/server.js` (loads `.env` via `dotenv`, listens on `process.env.PORT || 5000`).
- No root workspace/package manager config. Run commands from the relevant package directory. Both packages use npm (`package-lock.json`).

## Commands
- Web (`cd web`): `npm run dev` (Next dev, :3000), `npm run build`, `npm run start`, `npm run lint` (ESLint; uses `eslint-config-next` core-web-vitals + TS).
- API (`cd api`): `npm run dev` (`nodemon src/server.js`), `npm start` (`node src/server.js`).
- No test runner is configured. `api`'s `npm test` is a placeholder that exits with error; `web` has no `test` script. Don't assume tests exist.
- `api` uses `nodemon` in `dev` script but does not declare it in `package.json`; install/use a local/global `nodemon` if missing. `api/package.json` `main` is `src/index.js` but the runnable entry is `src/server.js`.

## Codebase notes
- Web routing/UI lives under `web/src/app/` (`layout.tsx`, `page.tsx`, `app/component/`). Shared util: `web/src/lib/utils.ts` re-exports `cn` from the `cn` package (not a clsx/tailwind-merge wrapper).
- Web aliases: `@/* -> web/src/*` (see `web/tsconfig.json`, `web/components.json`).
- `web/next.config.ts` enables `reactCompiler: true` and a Turbopack rule for `*.css` using `@tailwindcss/turbopack`; keep changes compatible with this setup.
- API routes are mounted at `/api` (`api/src/app.js` -> `api/src/routes/index.js`). Add new routes under `api/src/routes/` and wire them through the router/app.
- Env files are gitignored (`.env*`). API expects runtime config via `.env`/environment; no committed env example was found—do not invent required keys without confirming.

## Existing instructions
- Follow `web/AGENTS.md` (Next.js-generated). Before writing Next.js code, read the relevant docs under `web/node_modules/next/dist/docs/` as instructed there; this repo uses Next 16.5 and may differ from defaults.
