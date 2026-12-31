# Portfolio V2

Personal portfolio of **Valerian Kevin Casendra** ([Kylan1940](https://github.com/Kylan1940)) — a complete redesign of Portfolio V1 with a light, green and yellow visual identity.

**Live:** https://valeriankc.my.id

## Features

- **Hero → Navbar flow:** the intro screen shows first and the navbar stays hidden until the visitor scrolls past it.
- **About** with a live **GitHub contributions** calendar (year selector, totals, loading/error states).
- **Experience** and **Skills** driven by `src/lib/data.ts`.
- **Work** band with two side-by-side cards (Projects, Certificates) showing live counts. Each card expands into a full-screen view (shared element transition) with filters, search, sorting, "Show more", and loading / empty / error states. Data comes from Supabase through serverless endpoints.
- **Contact form** that sends email through Resend, with validation and double-submit protection.
- Responsive layout, keyboard-friendly navigation, `prefers-reduced-motion` support, light theme only.

## Tech stack

React 19 · TypeScript · Vite · Tailwind CSS 4 + hand-written CSS · Supabase · Vercel Serverless Functions · Resend · GitHub GraphQL API

Fonts (self-hosted via Fontsource): Fraunces and Hanken Grotesk.

## Project structure

```text
├── api/                      Vercel serverless functions
│   ├── certificates.ts       GET  /api/certificates
│   ├── projects.ts           GET  /api/projects
│   ├── github-contributions.ts  GET /api/github-contributions?year=YYYY
│   └── contact.ts            POST /api/contact
├── public/                   favicon, logo, robots.txt, sitemap.xml
├── src/
│   ├── components/           Hero, Header, About, Experience, Skills, Projects,
│   │                         Work, Showcase (card → full-screen view), Certificates,
│   │                         Contact, Footer, GitHubContributions,
│   │                         Reveal, SectionLabel (shared heading + state message)
│   ├── lib/
│   │   ├── data.ts           Static content (about, skills, experience, contact, nav)
│   │   ├── database.types.ts Supabase table types
│   │   ├── useApi.ts         Fetch hook (abort, loading, error, retry)
│   │   └── useReveal.ts      Scroll-reveal hook
│   ├── index.css             Design tokens and base styles
│   ├── section.css           Component and section styles
│   └── main.tsx
└── index.html                SEO / Open Graph metadata
```

## Getting started

```bash
npm install
npm run dev        # frontend only (the /api routes are not served by Vite)
```

To run the frontend **and** the API routes locally, use the Vercel CLI:

```bash
npm i -g vercel
vercel dev
```

Other scripts:

```bash
npm run lint       # ESLint
npm run build      # type-check + production build
npm run preview    # preview the production build
```

## Environment variables

Create a `.env` file (never commit it) or set these in Vercel → Project Settings → Environment Variables:

| Variable            | Used by                                  | Purpose                              |
| ------------------- | ---------------------------------------- | ------------------------------------ |
| `SUPABASE_URL`      | `api/projects`, `api/certificates`       | Supabase project URL                 |
| `SUPABASE_ANON_KEY` | `api/projects`, `api/certificates`       | Supabase anon (public) key           |
| `RESEND_API_KEY`    | `api/contact`                            | Sends contact-form emails            |
| `GITHUB_TOKEN`      | `api/github-contributions`               | Reads the contribution calendar      |

All secrets stay on the server side; the browser only talks to `/api/*`.

## API

| Method | Endpoint                               | Response                                                        |
| ------ | -------------------------------------- | --------------------------------------------------------------- |
| GET    | `/api/projects`                        | `{ "projects": [...] }` ordered by `sort_order`, then newest    |
| GET    | `/api/certificates`                    | `{ "certificates": [...] }` ordered by `issue_date` descending  |
| GET    | `/api/github-contributions?year=YYYY`  | `{ username, year, totalContributions, weeks }`                 |
| POST   | `/api/contact`                         | Body: `{ name, email, subject, message }` (all required)        |

### Supabase tables

Types live in `src/lib/database.types.ts`.

- `projects`: `id`, `name`, `description`, `stack` (text[]), `status` (`Live` | `In Progress` | `Planned` | `Archived`), `github`, `demo`, `sort_order`, `created_at`. The project with `sort_order = 1` is shown as featured.
- `certificates`: `id`, `title`, `provider`, `category` (`Mini Course` | `Training` | `Workshop` | `Webinar`), `issue_date`, `certificate_url`, `created_at`.

Both tables need a Row Level Security policy that allows public `select`.

## Editing content

- Personal text, skills, experience, contact links, and navigation: `src/lib/data.ts`.
- Colors, fonts, spacing: CSS variables at the top of `src/index.css`.
- Projects and certificates: edit rows in Supabase — no redeploy needed.

## Deployment

Deployed on Vercel. Push to the main branch, make sure the four environment variables are set, and Vercel builds the Vite app and serves `api/` as serverless functions.

## License

See [LICENSE](./LICENSE).
