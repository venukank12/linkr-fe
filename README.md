# Linkr Frontend

Next.js dashboard for managing short links and viewing analytics.

## Prerequisites

- Node.js 20+
- Running [linkr-be](../linkr-be) backend on port 8080

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.local.example .env.local

# 3. Start dev server
npm run dev
```

App runs at `http://localhost:3000`.

**Demo login** (prefilled on login page):
- Email: `demo@linkr.com`
- Password: `demo1234`

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:8080` | Backend API URL |
| `NEXT_PUBLIC_SHORT_URL_BASE` | `http://localhost:8080` | Base URL shown for short links |

## Pages

| Route | Description |
|-------|-------------|
| `/login` | Sign in |
| `/dashboard` | Analytics cards + links table (infinite scroll) |
| `/dashboard/links/[code]` | Single link stats + edit form |

## Features

- JWT auth via Context API (token in localStorage)
- Cursor-based infinite scroll for links list
- Debounced alias availability check
- FingerprintJS + localStorage visitor ID synced to cookie
- Native `fetch` for API calls (no axios)

Short link redirects are served by the backend, not this frontend.

See [DECISIONS.md](./DECISIONS.md) for design rationale.
