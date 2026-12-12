# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, …) working in this repository. `CLAUDE.md` only imports this file, so keep shared instructions here.

Personal portfolio site (privoznik.dev) built with Next.js 16 App Router, React 19, HeroUI, Tailwind CSS 3, framer-motion and i18next. Setup, scripts and environment variables are in [README.md](README.md).

## Contribution rules

Follow everything in [CONTRIBUTING.md](CONTRIBUTING.md) — commit message format, translation rules, linking, content and pre-PR checks apply to your changes too. In particular: run `npm run build` to verify changes (there is no test suite), and use Conventional Commit prefixes (`feat:`, `fix:`, `chore:`).

Note: `npm run lint` calls `next lint`, which was removed in Next 16, so it may fail; rely on `npm run build`.

## Architecture

### Localized routing
- `config/site.ts` defines `siteLocales` (`en`, `cs`, `chewbacca`, `groot`) and `defaultLocales` (`en`).
- `middleware.ts` **rewrites** (not redirects) any path without a non-default locale prefix to `/en/...`, which is why the default locale has no URL prefix and why `buildUrl` must be used for links.
- Pages receive `params: Promise<IInternationalizedPageParams>` and must `await params` to get `lang`; most components take a `lang` prop explicitly rather than reading it from context.
- `app/[lang]/layout.tsx` generates static params for all locales and builds metadata, language alternates and JSON-LD (`schema-dts`).

### Translations
- Single namespace: `app/i18n/locales/<lang>/globals.json`.
- The server `useTranslation` creates a fresh i18next instance per call; the `react-hooks/rules-of-hooks` eslint-disable comments around it are intentional (it is not a real hook).
- The client `useTranslation` syncs language with the `i18next` cookie.

### Contact form
`components/contact/*` (Formik + Yup schema in `validators/contactFormValidationSchema.ts`, Turnstile widget) calls the server action `sendContactEmail` in `app/actions.ts`, which re-validates with the same schema, verifies the Turnstile token with Cloudflare, then sends mail via nodemailer SMTP. It returns a boolean, not error details.

### UI
- `app/providers.tsx` wraps HeroUI, next-themes and react-cookie providers.
- Scroll/reveal animations (`Reveal`, `RevealSlide`, `HideOnScroll`) are in `components/animations/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
