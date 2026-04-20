# AntiGravity App — app.shabeer.online

The application layer of Shabeer Mohamed K's personal brand platform. Built with Next.js 16, this app lives at `app.shabeer.online` and is a seamless extension of the profile site at `shabeer.online`.

---

## Two-Property Architecture

| Property | URL | Stack | Repo |
|----------|-----|-------|------|
| Profile Site | [shabeer.online](https://www.shabeer.online) | Static HTML/CSS, GitHub Pages | Separate repo |
| **This App** | [app.shabeer.online](https://app.shabeer.online) | Next.js 16, Vercel | **This repo** |

Visitors land on shabeer.online → click "Launch Deal War Room →" → arrive here. The two sites share the same visual design tokens (fonts, colors, spacing) so visitors feel they never left.

---

## Local Setup

### Prerequisites
- Node.js 20+
- pnpm (`npm install -g pnpm`)

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/antigravity-app.git
cd antigravity-app

# 2. Install dependencies
pnpm install

# 3. Copy env file and fill in your keys
cp .env.local.example .env.local
# Edit .env.local — see the table below for where to get each key

# 4. Push database schema (after adding DATABASE_URL)
pnpm db:push

# 5. Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## Environment Variables

| Variable | What it is | Where to get it |
|----------|-----------|-----------------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk public key (starts with `pk_`) | [clerk.com](https://clerk.com) → Create App → API Keys |
| `CLERK_SECRET_KEY` | Clerk secret key (starts with `sk_`) | [clerk.com](https://clerk.com) → API Keys |
| `CLERK_WEBHOOK_SECRET` | Clerk webhook signing secret | [clerk.com](https://clerk.com) → Webhooks → Create Endpoint |
| `DATABASE_URL` | Neon PostgreSQL connection string | [neon.tech](https://neon.tech) → New Project → Connection string |
| `ANTHROPIC_API_KEY` | Claude API key (starts with `sk-ant-`) | [console.anthropic.com](https://console.anthropic.com) → API Keys |
| `RESEND_API_KEY` | Resend email API key (starts with `re_`) | [resend.com](https://resend.com) → API Keys |
| `LEMONSQUEEZY_API_KEY` | Lemon Squeezy API key (Phase 2) | [app.lemonsqueezy.com](https://app.lemonsqueezy.com) → Settings → API |

---

## Database

The app uses [Neon](https://neon.tech) serverless PostgreSQL with [Drizzle ORM](https://orm.drizzle.team).

```bash
# Push schema to database (creates all tables)
pnpm db:push

# Open Drizzle Studio (visual database browser)
pnpm db:studio
```

Tables created:
- `users` — synced from Clerk via webhook
- `deal_sessions` — every War Room query
- `waitlist` — email captures for Phase 2 modules
- `playbooks` — Phase 2 content library

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to production
vercel --prod
```

Add all environment variables in the Vercel dashboard under: Project → Settings → Environment Variables.

---

## Custom Domain Setup (app.shabeer.online)

1. Deploy to Vercel (step above)
2. In Vercel dashboard: Project → Settings → Domains → Add `app.shabeer.online`
3. At your domain registrar (where you bought shabeer.online), add:
   - **Type:** CNAME
   - **Name:** app
   - **Value:** `cname.vercel-dns.com`
4. Wait 5–30 minutes for DNS to propagate

---

## Day-One Launch Checklist

1. [ ] Add all API keys to `.env.local`
2. [ ] Run `pnpm db:push` (creates database tables)
3. [ ] Set up Clerk webhook at `/api/webhooks/clerk`
4. [ ] Run `vercel --prod` (deploy to Vercel)
5. [ ] Add CNAME record at domain registrar
6. [ ] Add `app.shabeer.online` as custom domain in Vercel dashboard
7. [ ] Replace Calendly link in `/advisory` page
8. [ ] Test War Room with a real deal

---

## Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + shadcn/ui components
- **Database:** Neon serverless PostgreSQL
- **ORM:** Drizzle ORM
- **Auth:** Clerk
- **AI:** Anthropic Claude (`claude-opus-4-5`)
- **Email:** Resend
- **Payments:** Lemon Squeezy (Phase 2)
- **Deployment:** Vercel
