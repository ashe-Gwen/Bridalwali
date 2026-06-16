# Bridalwali

A curated directory + booking site for **bridal & wedding tailors** in India.
Customers browse hand-picked couturiers by city and specialty, view portfolios,
and send a booking request. Bookings land in a lightweight admin dashboard.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**,
**Prisma 7** + **SQLite**, and **Zod**.

## Getting started

```bash
npm install
npx prisma migrate dev   # create the SQLite db + schema
npx prisma db seed       # load ~9 sample tailors
npm run dev              # http://localhost:3000
```

## Routes

| Route             | Purpose                                                        |
| ----------------- | -------------------------------------------------------------- |
| `/`               | Home — hero with city/specialty search, featured tailors, etc. |
| `/tailors`        | Directory with city + specialty filters (`?city=&specialty=`)  |
| `/tailors/[slug]` | Tailor profile, portfolio gallery, and booking form            |
| `/admin`          | Password-gated dashboard of booking requests                   |

## Booking flow

The booking form (`src/components/BookingForm.tsx`) posts to a Server Action
(`src/app/tailors/[slug]/actions.ts`) which validates with Zod
(`src/lib/validation.ts`) and writes a `Booking` row. New bookings start at
status `NEW` and can be advanced from the admin dashboard.

## Admin

Visit `/admin` and log in with the password from `ADMIN_PASSWORD` in `.env`
(default `bridalwali2026`). Inspect raw data anytime with `npx prisma studio`.

## Data model

`Tailor` and `Booking` — see `prisma/schema.prisma`. Cities, specialties and
service types are static constants in `src/lib/constants.ts`.

## Going to production

- Switch the datasource `provider` to `postgresql` in `prisma/schema.prisma`
  and the adapter in `src/lib/prisma.ts`, then set `DATABASE_URL`.
- Set a strong `ADMIN_PASSWORD`.
- Replace placeholder `picsum.photos` imagery with real tailor photos.

## Future phases

Tailor self-registration, online payments, availability calendars, customer
reviews, geolocation + maps, and email/WhatsApp notifications.
# Bridalwali
