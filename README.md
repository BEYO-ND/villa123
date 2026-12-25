# Villa 123 by Shaura Villas — Website

Premium marketing + reservation-request website for **Villa 123 by Shaura Villas (Dankotuwa, Sri Lanka)**.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**.

## What this includes

- Public marketing pages: Home, About, Accommodation, Facilities, Gallery, Experiences, Location, Contact, Policies
- Reservation flow: date/guest selection → live availability check → guest details → review → request submission
- Reservation status tracking page (token-based)
- Server-side API proxy routes (`/api/public/*`) that forward to Hospitality Plus public booking APIs
- SEO basics: metadata, Open Graph, sitemap, robots
- Config-driven contact/property details (no fabricated contact details)

## Important configuration (TBD before launch)

Update `lib/site.ts` and environment variables:

- Verified phone/WhatsApp/email/address
- Domain (`NEXT_PUBLIC_SITE_URL`)
- Official Villa 123 photos (replace placeholder Unsplash images in `lib/images.ts`)
- Hospitality Plus connection settings

## Environment

Copy `.env.example` to `.env.local` and set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
HP_API_BASE_URL=http://localhost:8000
HP_PUBLIC_API_KEY=
HP_TENANT_CODE=
HP_PROPERTY_CODE=
HP_PROPERTY_ID=
```

## Hospitality Plus integration (expected public API contract)

The website expects these Hospitality Plus endpoints (server-to-server):

- `GET /api/v1/public/availability?tenant_code=&property_code=&check_in=&check_out=&adults=&children=`
- `POST /api/v1/public/reservations` (reservation request; returns tracking token/reference; status must start as pending management approval)
- `GET /api/v1/public/reservations/{tracking_token}`
- `POST /api/v1/public/enquiries` (optional contact forwarding)

The website never exposes HP secrets to the browser; browser calls go to local Next.js `/api/public/*` routes.

## Run locally

```bash
npm install
npm run dev
```

> Note: This workspace environment may require Node 20.9+ (Node 22 recommended for the related BEYOND project). If install is incomplete, ensure `node_modules` are installed.

## Build

```bash
npm run build
npm run start
```

## Reservation safety notes

- Availability is always requested from Hospitality Plus (no hardcoded availability).
- The website validates dates/occupancy client-side and server-side in proxy routes.
- Final confirmation is performed by management in Hospitality Plus (request starts as pending).
- Tracking uses an opaque token (no sequential reservation ID in URL).
- Do not mark payments as confirmed from browser redirects; only verified server-side payment notifications (HP side).
