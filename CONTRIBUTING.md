# Contributing

Thanks for your interest in improving this site. Setup instructions are in the [README](README.md).

## Before you open a pull request

- Run `npm run build` and make sure it passes. It is the main check for type errors, since the project has no test suite.
- Check the pages you changed in the browser, in both light and dark theme and at mobile width.
- Keep each pull request focused on one change.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org) prefixes with a short, lowercase summary:

- `feat:` new features or content sections
- `fix:` bug fixes
- `chore:` text updates, SEO, config, dependency and build changes

Example: `fix: navbar links on mobile`

## Translations

- Every user-facing string goes through i18next. Do not hardcode text in components.
- Add each new key to **all four** locale files in `app/i18n/locales/` (`en`, `cs`, `chewbacca`, `groot`). The joke locales should stay in character.
- In server components use `useTranslation` from `@/app/i18n` (async); in client components use the one from `@/app/i18n/client`.

## Links and routing

- Pages belong under `app/[lang]/`.
- Build internal links with `buildUrl(lang, path)` from `helpers/UrlBuilder.ts`, never by hand, so English keeps its unprefixed URLs.
- When adding a page, add it to `navItems` in `config/site.ts` if it should appear in the navigation and sitemap.
- The joke locales are kept out of search engines (excluded from `app/sitemap.ts` and disallowed in `public/robots.txt`); keep it that way for new pages.

## Content

- Experience, positions, studies and navigation live in `config/site.ts`. Most string fields there are translation keys, so content changes usually touch both that file and the locale files.
- Put images in `public/images/`, preferably as compressed `.webp`.

## Code style

- TypeScript throughout; import with the `@/` path alias.
- Style with Tailwind classes and the shared variants in `components/primitives.ts`; use HeroUI components where one exists.
- Never commit `.env*.local` files or real credentials.
