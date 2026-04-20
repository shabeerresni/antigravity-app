# AntiGravity — Architecture & Migration Plan
# Shabeer Mohamed K | shabeer.online
# READ THIS FIRST before opening any prompt in Cursor

---

## THE BIG PICTURE

You have two properties. They work together as one seamless experience.

```
┌─────────────────────────────────────────────────────────────┐
│  PROPERTY 1: shabeer.online                                 │
│  Repo: your existing GitHub repo                            │
│  Host: GitHub Pages (stays exactly as-is)                   │
│  Stack: Plain HTML + CSS + JS (no change)                   │
│                                                             │
│  What changes:                                              │
│  → AntiGravity section added to index.html                  │
│  → Navbar gets "AntiGravity" link                           │
│  → "Launch Deal War Room" button → app.shabeer.online       │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ visitor clicks
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  PROPERTY 2: app.shabeer.online                             │
│  Repo: NEW repo (antigravity-app) on GitHub                 │
│  Host: Vercel (free tier)                                   │
│  Stack: Next.js 14 + Clerk + Neon + Claude API              │
│                                                             │
│  What it contains:                                          │
│  → Deal War Room (AI co-pilot — the core product)           │
│  → Playbook Vault (Phase 2)                                 │
│  → Shabeer Live (Phase 2)                                   │
│  → Advisory Match (Phase 2)                                 │
│  → Gravity Score (Phase 2)                                  │
└─────────────────────────────────────────────────────────────┘
```

## WHY THIS ARCHITECTURE

- GitHub Pages cannot run server-side code, databases, or streaming APIs
- Vercel runs Next.js natively — free tier is sufficient for MVP
- Subdomain app.shabeer.online keeps the brand unified
- Your profile page remains your SEO asset and credibility anchor
- The two sites share fonts, colors, and navbar — visitor never notices the handoff

---

## WHAT YOU NEED BEFORE STARTING

### Accounts to create (all free)
| Service | URL | What for |
|---|---|---|
| Vercel | https://vercel.com | Hosting the Next.js app |
| Neon | https://neon.tech | Serverless Postgres database |
| Clerk | https://clerk.com | User authentication |
| Anthropic | https://console.anthropic.com | Claude AI API |
| Resend | https://resend.com | Email (waitlists) |
| Lemon Squeezy | https://app.lemonsqueezy.com | Payments (can skip for MVP) |

### DNS change needed (one-time, ~5 minutes)
After deploying to Vercel, add this DNS record at your domain registrar:
```
Type: CNAME
Name: app
Value: cname.vercel-dns.com
```
This makes app.shabeer.online point to your Vercel deployment.
Vercel will then issue an SSL certificate automatically.

---

## THE TWO CURSOR PROMPTS IN THIS PACKAGE

| File | What it does | Which repo to open |
|---|---|---|
| PROMPT_A_PROFILE_SITE.md | Modifies your existing HTML site | Your existing shabeer.online repo |
| PROMPT_B_APP_BUILD.md | Builds the new Next.js app | New empty folder |
| .cursorrules | AI constitution for the Next.js app | Drop in the NEW repo root only |

### Sequence
1. Open your EXISTING profile repo in Cursor → run PROMPT_A
2. Review changes → commit → push → live on GitHub Pages immediately
3. Create a NEW empty folder → open in Cursor → drop in .cursorrules → run PROMPT_B
4. Configure API keys → deploy to Vercel → set up subdomain DNS

---

*Architecture designed for Shabeer Mohamed K | AntiGravity Platform | April 2026*
