# Next.js GymLog — Lauf-Tracker

## Überblick
Migration des bestehenden Lauf-Trackers von React+Vite (CSR) zu **Next.js App Router (SSR)**.
Praktikum 7: Server Components, Client Components, Layouts, dynamische Routen.
Praktikum 8: Datenbankintegration mit Prisma 7 + SQLite.

## Tech Stack
- Next.js (App Router) + TypeScript + TailwindCSS
- Server Components (Standard) + Client Components (`"use client"`)
- Prisma 7 + SQLite (libSQL Adapter) — kein Express mehr
- Server Actions für alle CRUD-Operationen

## Datenbankmodell
```prisma
model Run {
  id              Int       @id @default(autoincrement())
  date            String
  distanceKm      Float
  durationMin     Float
  avgPaceMinPerKm Float
  category        String
  createdAt       DateTime  @default(now())
  comments        Comment[]
}

model Comment {
  id        Int      @id @default(autoincrement())
  text      String
  createdAt DateTime @default(now())
  run       Run      @relation(fields: [runId], references: [id], onDelete: Cascade)
  runId     Int
}
```

## Seitenstruktur
```
app/
├── layout.tsx          Root Layout mit Navigation
├── page.tsx            Startseite /
├── action.ts           Server Actions (CRUD via Prisma)
├── about/
│   └── page.tsx        /about
└── items/
    ├── page.tsx        /items (Server Component)
    ├── new/
    │   └── page.tsx    /items/new (Neuer Lauf)
    └── [id]/
        └── page.tsx    /items/:id (Detailseite)
```

## Komponenten-Aufteilung
- **Server Components**: items/page.tsx, items/[id]/page.tsx
- **Client Components** (`"use client"`): FilterBar, AddRunForm, ItemCard, DeleteButton

## Fortschritt
### Praktikum 7 (Stand: 27.05.2026)
- [x] Types (`app/lib/types.ts`)
- [x] Root Layout mit Navigation
- [x] Startseite, About-Seite
- [x] Items-Übersicht (Server Component)
- [x] Dynamische Detailseite
- [x] Client Components (Filter, Form, Delete)

### Praktikum 8 (Stand: 02.06.2026)
- [x] Prisma 7 + SQLite Setup (`prisma/schema.prisma`, `prisma.config.ts`)
- [x] libSQL Adapter (`@prisma/adapter-libsql`)
- [x] Migration (`npx prisma migrate dev --name init`)
- [x] Seed-Daten (`prisma/seed.ts`)
- [x] Server Actions (`app/action.ts`)
- [x] UI auf Prisma umgestellt (kein Express mehr)

---

## Befehle
- `npm run dev -- -p 3001` — Next.js Dev-Server starten
- `npx prisma migrate dev` — Migration ausführen
- `npx prisma db seed` — Testdaten einfügen
- `npx prisma studio` — Daten im Browser ansehen
- `npm run lint` — Linting

## Hinweise
- Datenbank liegt in `dev.db` (Projekt-Root)
- Express-Backend (`/Users/bendit.str/Uni/GymLog/`) wird nicht mehr benötigt
- Altes React+Vite-Projekt als Referenz: `/Users/bendit.str/Uni/React_GymLog/`
