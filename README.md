# Lunch Box

A full-stack food-ordering app: browse a menu, fill a cart, place orders, and run the restaurant from an admin dashboard. Built by [Vaishak Nair](https://vaishak101.netlify.app/) as a portfolio project.

This is a ground-up rewrite of the original MERN version ([vaishak101/lunch-box](https://github.com/vaishak101/lunch-box)) as a serverless Next.js app with Postgres. It keeps the original design and fixes its security problems.

**Try it:** open the live demo and click **Try as a diner** or **Try as an admin** on the login page. No sign-up needed. Demo data resets every night.

## Features

**Diners**
- Menu with category filters, a veg-only switch and search
- Cart with quantity controls, saved across reloads; sticky panel on desktop, drawer on mobile
- Order history and profile management (update details, change password, delete account)
- Password reset by email

**Admins**
- Add, edit, hide and delete menu items
- Monthly orders, revenue and average-order tiles, plus a trending-dishes chart
- Customer list, contact-form inbox, and creating other admins

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router, Server Components, Server Actions), React 19 |
| Database | Postgres on [Neon](https://neon.tech) (serverless HTTP driver) with [Drizzle ORM](https://orm.drizzle.team) |
| Auth | bcrypt password hashes, HS256 session JWT in an httpOnly cookie ([jose](https://github.com/panva/jose)) |
| Validation | [Zod](https://zod.dev), shared by every server action |
| Styling | Tailwind CSS 4 with the original Lunch Box colours and Rubik font as design tokens |
| Motion | Plain CSS and the View Transitions API; no animation library |
| Hosting | Vercel, with Vercel Cron for the nightly demo reset |

## Security

- **Server-side authority.** Prices and order totals are computed from the database, so the browser can't set them. Every page and action re-checks the session, the account status and the role. `proxy.ts` only does early redirects.
- **Sessions.** httpOnly, SameSite=Lax cookies. Changing your password signs out your other sessions.
- **Password reset.** Random tokens, stored only as SHA-256 hashes, that expire after 15 minutes. The response is the same whether or not an account exists, so the form can't be used to discover accounts.
- **Abuse limits.** Rate limits (stored in Postgres) on login, sign-up, reset, contact and ordering.
- **Demo safety.** Demo accounts can't change credentials, delete themselves or create admins. The demo admin sees real visitors' personal details masked.
- **Security headers.** `X-Frame-Options`, `nosniff`, HSTS, `Referrer-Policy` and `Permissions-Policy`.

### Supply chain

Dependencies are managed with **pnpm** and locked down in [`pnpm-workspace.yaml`](pnpm-workspace.yaml):

- **`minimumReleaseAge`: 7 days.** A newly published version, which may be malicious, is never installed.
- **`trustPolicy: no-downgrade`.** Rejects a release whose publishing trust is weaker than an earlier one's, a common sign of a hijacked package.
- **Install scripts blocked.** Dependency install scripts don't run; the reviewed exceptions are listed, and [`scripts/check-builds.mjs`](scripts/check-builds.mjs) fails CI on any new one.
- **Exact versions.** Every package is pinned to an exact version and the lockfile is committed.
- **CI checks.** CI runs `pnpm audit`, lint, type checks and a build. GitHub Actions are pinned to commit SHAs.
- **Fewer packages.** No axios, moment, carousel, chart or email SDKs; `fetch`, `Intl` and CSS do the job.

## Run it locally

You need Node 24+, pnpm 10 (`corepack enable` sets it up) and a free Neon Postgres database.

```bash
pnpm install
cp .env.example .env.local        # then fill in DATABASE_URL and AUTH_SECRET
pnpm db:migrate                   # create the tables
pnpm seed                         # load the demo menu, users and orders
pnpm dev                          # http://localhost:3000
```

To create `AUTH_SECRET`, run:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

In development, password-reset links are printed to the terminal instead of being emailed.

| Script | What it does |
|---|---|
| `pnpm dev` / `build` / `start` | Next.js |
| `pnpm lint` / `typecheck` | ESLint and TypeScript |
| `pnpm db:generate` | Create a SQL migration after changing `src/db/schema.ts` |
| `pnpm db:migrate` | Apply migrations |
| `pnpm seed` | **Wipe all data** and restore the demo dataset |

## Deploy on Vercel

1. Import the repository in Vercel. It detects Next.js and pnpm.
2. In **Storage**, add a **Neon** Postgres database and connect it to the project. This sets `DATABASE_URL`.
3. Add these environment variables:
   - `AUTH_SECRET`: a random string of at least 32 characters
   - `CRON_SECRET`: a random string of at least 16 characters, used by the nightly reset job
   - Optional, for reset emails: `RESEND_API_KEY` and `EMAIL_FROM`. You can also set `APP_URL` if you use a custom domain.
4. From your machine, with the production `DATABASE_URL` in `.env.local`, run `pnpm db:migrate` and then `pnpm seed`.
5. Deploy. The cron job in [`vercel.json`](vercel.json) resets the demo data every day at 03:00 IST.

## Project structure

```
src/
  app/(site)/       public pages: home, about, contact, login, signup, password reset
  app/(app)/        dashboard/ (diners) and admin/ (admins)
  app/api/cron/     nightly demo reset
  actions/          server actions (all mutations)
  components/       UI pieces; components/home, menu, admin, account
  db/               schema, client, seed data, reset
  lib/              auth, validation, rate limiting, email, queries
  proxy.ts          early route protection
drizzle/            SQL migrations
```
