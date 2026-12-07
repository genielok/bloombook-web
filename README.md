# Bloombook — Salon & Spa Booking Platform (Frontend)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

### [▶ Live demo](https://temporary-agile-sulfur-diyqapj.vercel.app) · [Backend API repo](https://github.com/genielok/bloombook-backend)

| Try it as | How |
| --- | --- |
| **Customer** | Open the live demo, browse studios and book an appointment — no account needed (guest booking) |
| **Studio owner** | Open the [admin login](https://temporary-agile-sulfur-diyqapj.vercel.app/admin/login) and sign in with `demo.admin@bloombook.app` / `BloomBookDemo2026!` |

> The demo account is read-only for uploads and profile changes. The backend runs
> on a free tier and sleeps when idle, so the very first load may take ~30–50 s.

<p align="center">
  <img src="docs/booking-flow.gif" alt="Guest booking flow: explore studios, pick a service, choose a time slot and confirm" width="860">
</p>

| Discover studios | Real-time availability |
| --- | --- |
| ![Explore page](docs/explore.png) | ![Date and time selection](docs/booking.png) |

| Studio dashboard | Weekly calendar |
| --- | --- |
| ![Admin dashboard](docs/admin-dashboard.png) | ![Admin calendar](docs/admin-calendar.png) |

<details>
<summary>More: bookings management</summary>

![Admin bookings list](docs/admin-bookings.png)
</details>

## Highlights

- **Two products in one codebase** — a customer booking app and a studio admin dashboard, with separate auth realms
- **Real availability engine** — 7-day slot grid computed server-side from opening hours, service duration, studio capacity and existing bookings
- **Production setup** — deployed on Vercel; `/api/*` is proxied to the FastAPI backend on Render so auth cookies stay first-party
- **Public demo mode** — a protected demo tenant recruiters can explore safely

Bloombook is a booking SaaS for beauty and wellness businesses — hair salons, nail studios, spas, barbershops, and massage studios. It gives customers a way to discover local studios and book appointments online, and gives studio owners an admin dashboard to manage bookings, staff, services, and business settings.

This repository is the **frontend**, built with Next.js. It talks to a separate backend API over REST (configured via `NEXT_PUBLIC_API_URL`); this repo does not own the database.

## What it does

**Client side** (customer-facing)
- Browse and search studios by category (hair, nails, massage, spa, barber), location, and keyword
- View a studio's detail page: services, pricing, business hours, and available time slots
- Book an appointment, review the receipt/line items, and get a confirmation with a booking reference
- Create an account, sign in, and manage bookings from an account area (view, reschedule, cancel)

**Admin side** (studio-facing)
- Sidebar dashboard shell (calendar, bookings, services, staff, settings) built on `shadcn/ui`
- Dashboard overview with booking metrics, today's appointments, and a rolling 7-day daily revenue chart
- Bookings list and detail view with status handling and staff assignment
- Calendar view of scheduled appointments
- Basic staff management (list, add, edit, delete)
- Service catalog management (create/edit services and control whether they are bookable)
- Studio settings: account info, business hours, booking policy/rules
- Admin authentication (login/register) separate from client auth

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling / UI:** Tailwind CSS 4, shadcn/ui, Radix UI primitives, `lucide-react` icons
- **Forms & validation:** React Hook Form + Zod
- **Data tables:** TanStack Table
- **Charts:** Recharts
- **Dates:** `date-fns`, `dayjs`, `react-day-picker`
- **Auth:** NextAuth (Google OAuth provider) for the client app, plus a separate cookie-based admin auth flow against the backend API
- **Payments:** Stripe (`stripe`, `@stripe/stripe-js`)
- **State:** Redux Toolkit (client-side app state)
- **API layer:** thin `fetch` wrapper (`src/app/lib/http.ts`) calling a backend REST API — the frontend has no direct database access; `prisma`/`postgres` deps exist for local tooling/reference only

## Project structure

```
src/
├── app/
│   ├── admin/(main)/       # Studio admin dashboard: bookings, calendar, services, staff, settings
│   ├── client/(main)/      # Customer-facing app: explore, studio detail, booking, account
│   ├── client/login/       # Customer sign in / create account
│   ├── api/                # Typed API client functions + DTOs (admins, clients)
│   └── lib/                # Shared frontend utilities (HTTP client, server actions)
├── components/ui/          # shadcn/ui component library
├── hooks/                  # Shared React hooks (e.g. data table hook)
├── lib/                    # Shared helpers
└── auth.ts / auth.config.ts # NextAuth configuration
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Requires a running backend API reachable at `NEXT_PUBLIC_API_URL` (set in `.env`, e.g. `http://localhost:8000`) — see the [backend README](https://github.com/genielok/bloombook-backend#running-locally) to start it with sample data.

In production, set `BACKEND_URL` instead: `next.config.ts` rewrites `/api/*` to the backend, so the browser only talks to the Vercel origin.

Other scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
npm run check       # typecheck + lint
npm run build        # production build
```

## Admin API contracts

All admin requests are authenticated with the admin session cookie and use the
shared `{ code, message, data, total }` response envelope.

### Staff

The basic staff UI expects authenticated JSON endpoints under the admin API:

| Method | Endpoint | Request body | Response `data` |
| --- | --- | --- | --- |
| `GET` | `/api/admin/staff` | — | `Staff[]` |
| `POST` | `/api/admin/staff/create` | `StaffInput` | `Staff` |
| `POST` | `/api/admin/staff/edit` | `{ id, ...StaffInput }` | `Staff` |
| `POST` | `/api/admin/staff/delete` | `{ id }` | `null` |

`StaffInput` contains `name`, `email`, `phone`, `role`, and `bio` as strings.
`Staff` adds an `id` string. The backend should scope every operation to the
authenticated admin's studio; deletion may be implemented as a soft delete
when booking history references the staff member.

### Services

Service create/edit payloads include `description` and `active`. The service
list exposes an Active switch that calls:

| Method | Endpoint | Request body | Response `data` |
| --- | --- | --- | --- |
| `POST` | `/api/admin/services/status` | `{ id, active }` | `Service` |

Inactive services remain visible to the studio admin but are excluded from the
customer-facing studio detail, availability checks, and new bookings.

Booking updates accept `staffId: string | null` at
`POST /api/admin/bookings/update`. The booking detail response returns the
assigned staff as `staff: Staff | null`.

### Dashboard revenue

The `GET /api/admin/dashboard` response supplies the revenue chart as
`revenueLast7Days: Array<{ date: string; amount: number }>`, with dates in
`YYYY-MM-DD` format. It may omit dates with no revenue; the frontend fills any
missing days in the rolling 7-day window with zero.
