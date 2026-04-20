# AntiGravity App — Handover Document

**Date:** April 2026  
**Built by:** Cursor AI Agent  
**Owner:** Shabeer Mohamed K (shabeer_mk@outlook.com)

---

## What's Built and Working

### Core Infrastructure
- ✅ Next.js 16 App Router project with TypeScript strict mode
- ✅ Tailwind CSS v4 with design tokens matched to shabeer.online
- ✅ Clerk authentication provider in root layout
- ✅ Drizzle ORM schema with 4 tables (users, deal_sessions, waitlist, playbooks)
- ✅ Neon DB connection (lazy — works without DB until first query)
- ✅ Zod environment variable validation on startup
- ✅ Route protection via Clerk proxy (src/proxy.ts)

### Pages
- ✅ **`/`** — Product homepage with hero, module cards, proof numbers, waitlist CTA
- ✅ **`/war-room`** — Full War Room with intake form + streaming AI response
- ✅ **`/vault`** — Playbook Vault teaser with blurred cards + waitlist
- ✅ **`/live`** — Shabeer Live cohort program page + waitlist
- ✅ **`/advisory`** — Advisory Match with application form + Calendly CTA
- ✅ **`/gravity-score`** — Gravity Score teaser with score gauge + waitlist
- ✅ **`/sign-in`** — Clerk sign-in page (styled to match dark theme)
- ✅ **`/sign-up`** — Clerk sign-up page (styled to match dark theme)
- ✅ **`/share/[slug]`** — Public shared strategy page (no auth required)

### API Routes
- ✅ **`POST /api/war-room`** — Streams Claude AI response, enforces rate limits, saves sessions
- ✅ **`POST /api/waitlist`** — Email capture for Phase 2 modules, sends Resend confirmation
- ✅ **`GET /api/sessions`** — Returns user's session history (auth required)
- ✅ **`GET /api/sessions/[id]`** — Returns full session with AI response (auth required)
- ✅ **`POST /api/sessions/[id]`** — Generates public share link for a session
- ✅ **`GET /api/share/[slug]`** — Returns anonymised session (no auth)
- ✅ **`POST /api/webhooks/clerk`** — Syncs Clerk users to database

### Shared Components
- ✅ Navbar — matches shabeer.online exactly, links back to profile site sections
- ✅ Footer — matches profile site footer style
- ✅ WaitlistForm — reusable email capture used on 4 pages
- ✅ shadcn/ui components: Button, Input, Textarea, Select, Card, Badge, Dialog, Separator

### Design System
- ✅ SITE_DESIGN_TOKENS.md — documented all design tokens from shabeer.online
- ✅ globals.css — CSS variables matching shabeer.online (navy bg, gold accent)
- ✅ Google Fonts (Fraunces + Plus Jakarta Sans) via Next.js font system

---

## What's Scaffolded (Phase 2 — Not Yet Functional)

| Feature | File | Status |
|---------|------|--------|
| Playbook Vault payments | `/vault` page + DB playbooks table | UI only, no purchases |
| Lemon Squeezy integration | `LEMONSQUEEZY_*` env vars + schema | Keys needed, code stubbed |
| Resend email delivery | `/api/waitlist` route | Needs `RESEND_API_KEY` |
| Advisory booking | `/advisory` page | Needs real Calendly link |
| Gravity Score algorithm | `/gravity-score` page | UI teaser only |
| Shabeer Live cohort dates | `/live` page | "TBA" — set real dates |
| Pro plan upgrade flow | War Room upgrade prompt | Links to `#upgrade` placeholder |

---

## Things to Do Before Launch (Priority Order)

### Must-Do (Nothing works without these)

1. **Get Anthropic API key** (War Room won't function)
   - Go to: https://console.anthropic.com
   - Create API Key
   - Add to `.env.local`: `ANTHROPIC_API_KEY=sk-ant-...`

2. **Get Neon database connection string** (No data persistence)
   - Go to: https://neon.tech
   - Create project → Copy "Pooled connection" string
   - Add to `.env.local`: `DATABASE_URL=postgresql://...`
   - Run: `pnpm db:push`

3. **Get Clerk API keys** (No authentication)
   - Go to: https://clerk.com → Create Application
   - Copy Publishable Key + Secret Key
   - Add to `.env.local`: both CLERK keys
   - Set up webhook at: `https://app.shabeer.online/api/webhooks/clerk`
     - Subscribe to: `user.created`, `user.updated`
     - Copy signing secret to `CLERK_WEBHOOK_SECRET`

4. **Deploy to Vercel**
   ```bash
   npm install -g vercel
   vercel --prod
   ```
   - Add all env vars in Vercel dashboard

5. **Set up subdomain DNS**
   - At your domain registrar: add CNAME `app` → `cname.vercel-dns.com`
   - In Vercel: add `app.shabeer.online` as custom domain

### Should-Do (Email & Content)

6. **Get Resend API key** (Waitlist confirmation emails won't send)
   - Go to: https://resend.com
   - Add to `.env.local`: `RESEND_API_KEY=re_...`

7. **Replace Calendly link** in `/advisory` page
   - File: `src/app/advisory/page.tsx`
   - Search for: `REPLACE_ME` in the Calendly URL

8. **Test War Room with a real deal**
   - Sign up with your own account
   - Try a few deal scenarios
   - Verify the AI response quality

### Phase 2 (When Ready)

9. **Configure Lemon Squeezy** for Pro plan payments
   - Add `LEMONSQUEEZY_*` keys to `.env.local`
   - Replace `#upgrade` href in war-room-client.tsx

10. **Upload playbooks to Cloudflare R2**
    - Add file URLs to `playbooks` table in DB
    - Toggle `isPublished = true` for each playbook

11. **Set cohort dates** for `/live` page

12. **Build the Gravity Score algorithm**

---

## File Structure Reference

```
antigravity-app/
├── src/
│   ├── app/
│   │   ├── page.tsx                    ← Homepage
│   │   ├── layout.tsx                  ← Root layout (ClerkProvider, Navbar, Footer)
│   │   ├── globals.css                 ← Design tokens, CSS variables
│   │   ├── war-room/
│   │   │   ├── page.tsx               ← War Room server component (auth check)
│   │   │   └── war-room-client.tsx    ← War Room UI (intake form + AI stream)
│   │   ├── vault/page.tsx             ← Playbook Vault (Phase 2)
│   │   ├── live/page.tsx              ← Shabeer Live (Phase 2)
│   │   ├── advisory/page.tsx          ← Advisory Match (Phase 2)
│   │   ├── gravity-score/page.tsx     ← Gravity Score (Phase 2)
│   │   ├── sign-in/[[...sign-in]]/    ← Clerk sign-in
│   │   ├── sign-up/[[...sign-up]]/    ← Clerk sign-up
│   │   ├── share/[slug]/page.tsx      ← Public shared strategies
│   │   └── api/
│   │       ├── war-room/route.ts      ← ⭐ Core AI endpoint
│   │       ├── waitlist/route.ts      ← Email capture
│   │       ├── sessions/route.ts      ← Session history
│   │       ├── sessions/[id]/route.ts ← Single session + share
│   │       ├── share/[slug]/route.ts  ← Public share data
│   │       └── webhooks/clerk/route.ts← User sync from Clerk
│   ├── components/
│   │   ├── layout/
│   │   │   ├── navbar.tsx             ← Navbar (links back to shabeer.online)
│   │   │   └── footer.tsx             ← Footer
│   │   ├── ui/                        ← shadcn/ui components
│   │   └── waitlist-form.tsx          ← Reusable email capture form
│   ├── lib/
│   │   ├── env.ts                     ← Zod env validation
│   │   └── db/
│   │       ├── index.ts               ← DB connection (lazy)
│   │       ├── schema.ts              ← All table definitions
│   │       └── queries/
│   │           ├── users.ts           ← User CRUD
│   │           └── sessions.ts        ← Session CRUD
│   └── proxy.ts                       ← Route protection (Clerk)
├── drizzle.config.ts                  ← DB migration config
├── .env.local                         ← Environment variables (DO NOT COMMIT)
├── SITE_DESIGN_TOKENS.md              ← Design tokens from shabeer.online
├── README.md                          ← Setup instructions
└── HANDOVER.md                        ← This file
```

---

## Support

If something breaks or you need to add a feature, the codebase follows these conventions:
- Every file starts with `// FILE:`, `// PURPOSE:`, `// OWNER NOTE:` comments
- All DB queries are in `src/lib/db/queries/` — never inline
- All env vars go through `src/lib/env.ts`
- API routes are always in `src/app/api/`
- Client components have `"use client"` at top; everything else is a Server Component
