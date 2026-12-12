# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Personal portfolio site (privoznik.dev) built with Next.js 16 App Router, React 19, HeroUI, Tailwind CSS 3, framer-motion and i18next. Setup, scripts and environment variables are in @README.md.

## Contribution rules

Follow everything in @CONTRIBUTING.md — commit message format, translation rules, linking, content and pre-PR checks apply to your changes too. In particular: run `npm run build` to verify changes (there is no test suite), and use Conventional Commit prefixes (`feat:`, `fix:`, `chore:`).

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
