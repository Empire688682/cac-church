# CAC – Christ Apostolic Church Website

Full-featured church website with member portals, contribution tracking,
sermons, events, prayer requests, and a pastor's blog.

## Tech Stack

| Layer       | Tool                                     |
|-------------|------------------------------------------|
| Framework   | Next.js 15 (App Router)                  |
| Auth        | NextAuth v5                              |
| Database    | Supabase (Postgres + Realtime)           |
| Payments    | Paystack (NGN-native)                    |
| State       | Zustand                                  |
| Forms       | React Hook Form + Zod                    |
| Styling     | Tailwind CSS                             |

## Getting Started

```bash
cp .env.example .env.local
# Fill in your Supabase, NextAuth, and Paystack keys
npm install
npm run dev
```

## Portals

Each portal (`/portal/youth`, `/portal/mothers`, etc.) is protected
by `src/middleware.ts`. Members can only access their own group.
Admins bypass all portal restrictions.

## Contribution Types

- **Navy dues** – monthly, per group
- **Tithe** – monthly, personal
- **Offering** – per service
- **Building fund** – periodic
- **Special** – one-off drives

## Folder Structure

See STRUCTURE.md for a full breakdown of every folder and file.
