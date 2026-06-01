# Project Structure

```
cac-church/
├── public/                      # Static assets
│   ├── images/                  # Church photos, banners
│   ├── icons/                   # Favicons, PWA icons
│   └── fonts/                   # Self-hosted fonts (optional)
│
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── layout.tsx           # Root layout (metadata, providers)
│   │   ├── (public)/            # Route group — Navbar + Footer included
│   │   │   ├── layout.tsx       # Public layout wrapper
│   │   │   ├── page.tsx         # / Home page
│   │   │   ├── about/           # /about
│   │   │   ├── sermons/         # /sermons — audio, video library
│   │   │   ├── events/          # /events — upcoming programmes
│   │   │   ├── prayer/          # /prayer — requests + wall
│   │   │   ├── give/            # /give — online offering
│   │   │   └── contact/         # /contact
│   │   │
│   │   ├── auth/                # Auth pages (no Navbar)
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── forgot-password/
│   │   │
│   │   ├── portal/              # Protected member portals
│   │   │   ├── layout.tsx       # Shared sidebar for all portals
│   │   │   ├── youth/           # /portal/youth
│   │   │   ├── mothers/         # /portal/mothers
│   │   │   ├── fathers/         # /portal/fathers
│   │   │   ├── workers/         # /portal/workers
│   │   │   └── children/        # /portal/children
│   │   │
│   │   ├── admin/               # Admin-only dashboard
│   │   │
│   │   └── api/                 # API routes (REST)
│   │       ├── auth/            # NextAuth handlers
│   │       ├── contributions/   # GET + POST contributions
│   │       ├── events/          # GET + POST events
│   │       ├── sermons/         # GET sermons
│   │       ├── prayer/          # GET + POST prayer requests
│   │       └── users/           # Member management
│   │
│   ├── components/
│   │   ├── ui/                  # Reusable primitives (Button, Card, Modal…)
│   │   ├── layout/              # Navbar, Footer, PortalSidebar
│   │   ├── portal/              # Portal-specific components
│   │   ├── contributions/       # ContributionCard, ContributionForm, GroupStats
│   │   ├── sermons/             # SermonCard, SermonPlayer
│   │   ├── events/              # EventCard, EventCalendar
│   │   ├── prayer/              # PrayerCard, PrayerForm
│   │   ├── public/              # Hero, PortalGrid, TestimonialSlider
│   │   └── providers/           # AuthProvider, QueryProvider
│   │
│   ├── lib/
│   │   ├── auth/
│   │   │   └── guards.ts        # requireAuth, requirePortalAccess, requireRole
│   │   ├── db/                  # Supabase client + query helpers
│   │   ├── utils/
│   │   │   ├── cn.ts            # Tailwind class merger
│   │   │   └── currency.ts      # formatNGN()
│   │   ├── hooks/               # useContributions, useSermons, useUser…
│   │   └── validations/
│   │       ├── auth.ts          # loginSchema, registerSchema
│   │       └── contribution.ts  # contributionSchema
│   │
│   ├── types/
│   │   └── index.ts             # User, Contribution, Sermon, ChurchEvent…
│   │
│   ├── store/
│   │   └── authStore.ts         # Zustand auth state
│   │
│   ├── config/
│   │   └── site.ts              # siteConfig, portalConfig, contributionTypes
│   │
│   ├── styles/
│   │   └── globals.css          # Tailwind base + CSS variables
│   │
│   └── middleware.ts            # Route protection for /portal and /admin
│
├── .env.example                 # All required environment variables
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```
