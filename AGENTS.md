# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, …) working in this repository. `CLAUDE.md` only imports this file, so keep shared instructions here.

Personal portfolio site (privoznik.dev) built with Next.js 16 App Router, React 19, HeroUI, Tailwind CSS 3, framer-motion and i18next. Setup, scripts and environment variables are in [README.md](README.md).

## Contribution rules

Follow everything in [CONTRIBUTING.md](CONTRIBUTING.md) — commit message format, translation rules, linking, content and pre-PR checks apply to your changes too. In particular: run `npm run build` and `npm run lint` to verify changes (there is no test suite), and use Conventional Commit prefixes (`feat:`, `fix:`, `chore:`).

## Architecture

### Localized routing
- `config/site.ts` defines `siteLocales` (`en`, `cs`, `chewbacca`, `groot`) and `defaultLocale` (`en`).
- `proxy.ts` (the Next 16 name for middleware) **rewrites** any path without a locale prefix to `/en/...` and redirects explicit `/en/...` URLs to the unprefixed form, so the default locale has no URL prefix. Build internal links with `buildUrl` (and `switchLocale` for the language switch) from `helpers/url.ts`.
- There is no `app/layout.tsx`: `app/[lang]/layout.tsx` is the root layout. It generates static params for all locales and builds the site-wide metadata and JSON-LD (`schema-dts`).
- Pages and layouts are typed with `LocaleParams` from `@/types` and must `await params` to get `lang`; components take a `lang` prop explicitly. Subpages export `generateMetadata` built with `buildPageMetadata` from `helpers/metadata.ts`.
- Unknown paths hit `[...not-found]/page.tsx`, which calls `notFound()`, so `app/[lang]/not-found.tsx` renders with a real 404 (it reads the locale via `next/root-params`).

### Translations
- Single namespace: `app/i18n/locales/<lang>/globals.json`.
- Server code uses `getTranslation(lang)` from `@/app/i18n` (async, a fresh i18next instance per call). Interpolate with `t(key, { name })` and `{{name}}` in the JSON; don't build sentences from several keys.
- Client components get translations from `I18nProvider` (`app/i18n/client.tsx`): the `[lang]` layout passes the current language's resources from `app/i18n/resources.ts`, and the client instance initialises synchronously so hydration matches the server HTML. The client `useTranslation()` takes no arguments.

### Contact form
`components/contact/*` (Formik + Yup schema in `validators/contactFormValidationSchema.ts`, Turnstile widget) calls the server action `sendContactEmail` in `app/actions.ts`, which re-validates with the same schema, verifies the Turnstile token with Cloudflare, then sends mail via nodemailer SMTP. It returns a boolean, not error details.

### UI
- `app/providers.tsx` wraps the i18n, HeroUI and next-themes providers.
- Design tokens (content widths, brand colours, font) live in `tailwind.config.ts`; the type scale (`type-*`) and shared class combinations (`surface-card`) are in `styles/globals.css`. Pick a token or a `type-*` role instead of arbitrary values (`max-w-[…]`, `text-[…]`, hex colours) or a raw `text-<size>` + `font-<weight>` combination.
- Shared building blocks are in `components/ui/` (`HeroBand`, `PageSection`, `SectionHeading`, `CtaLink`, `CtaGroup`, `SurfaceCard`, `SkillChips`, `MessageSection`, `Icons`). Compose pages from them instead of copying markup; merge classes with `cn` from `@heroui/react` so a `className` from outside overrides the defaults.
- Folders: `components/ui/` primitives, `components/layout/` (Navbar, Footer, switches, `SocialLinks`), `components/shared/` sections used on several pages, and one folder per page (`home/`, `about/`, `projects/`, `cv/`, `contact/`). Component files are PascalCase with named exports.
- Prefer server components; keep `"use client"` to the interactive leaf (e.g. `ProjectsView` receives server-rendered lists as props).
- Animations are in `components/animations/`: `Reveal` (fade up on scroll into view; `slide` adds the primary wipe used on headings), `HideOnScroll` (`hero` / `soft` presets), `SlideIn`. Use them from server components rather than making a whole section a client component.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
