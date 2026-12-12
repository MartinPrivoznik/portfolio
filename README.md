# privoznik.dev

Personal portfolio of Martin Přívozník — about, projects, CV and contact pages, available in English, Czech, and two joke languages (Chewbacca and Groot).

Live at [privoznik.dev](https://privoznik.dev).

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) with React 19 and TypeScript
- [HeroUI](https://heroui.com) + [Tailwind CSS 3](https://tailwindcss.com) + [tailwind-variants](https://tailwind-variants.org)
- [framer-motion](https://motion.dev) for animations
- [i18next](https://www.i18next.com) / react-i18next for translations
- Formik + Yup, Cloudflare Turnstile and nodemailer for the contact form

## Getting started

Requirements: Node.js and npm.

```bash
npm install
cp .env.example .env.local   # fill in SMTP and Turnstile values
npm run dev
```

The site runs at <http://localhost:3000>. The contact form only works when the variables in `.env.local` are set; the rest of the site works without them.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT` | SMTP server used to send contact messages (TLS) |
| `SMTP_AUTH_USER`, `SMTP_AUTH_SECRET` | SMTP credentials; the user is also the sender address |
| `CONTACT_EMAIL` | Where contact form messages are delivered |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (client) |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key (server) |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (webpack) |
| `npm run build` | Production build (webpack), also type-checks |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (flat config in `eslint.config.mjs`) |

## Project structure

```
app/[lang]/      Localized pages (home, about, projects, cv, contact)
app/i18n/        i18next setup and locale JSON files
app/actions.ts   Server action that sends contact form emails
components/      ui/ primitives, layout/ shell, shared/ sections, one folder per page
config/site.ts   Site content: navigation, experience, studies, locales
helpers/         URL building, page metadata and small utilities
proxy.ts         Serves the default locale (en) without a URL prefix
styles/          Global CSS: type scale and shared utilities
tailwind.config.ts  Design tokens
public/          Static assets and robots.txt
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
