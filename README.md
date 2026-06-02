<p align="center">
  <img src="https://img.shields.io/badge/Framework-Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Database-SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white"/>
  <img src="https://img.shields.io/badge/ORM-Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white"/>
  <img src="https://img.shields.io/badge/Styles-TailwindCSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white"/>
</p>

<h1 align="center">GymLog — Lauf-Tracker</h1>
<p align="center">Eine Next.js App Router Anwendung zum Tracken von Läufen mit persistenter SQLite-Datenbank via Prisma.</p>

---

## Überblick

GymLog ist ein Lauf-Tracker der im Rahmen eines Uni-Praktikums entwickelt wurde. Das Projekt migriert einen bestehenden React+Vite Client-Side-Renderer zu einem **Next.js App Router** mit Server Components und ersetzt das Express-Backend durch direkte Datenbankanbindung via **Prisma + SQLite**.

---

## Features

- **Läufe verwalten** — Erstellen, anzeigen und löschen von Trainingseinheiten
- **Kategorien & Filter** — Kurzlauf, Mittellauf, Langlauf, Intervall, Sonstiges
- **Detailansicht** — Distanz, Dauer, Pace und Kommentare pro Lauf
- **Persistente Datenbank** — SQLite via Prisma, Daten überleben Server-Neustarts
- **Server Components** — Daten werden serverseitig geladen, kein Client-State nötig
- **Server Actions** — CRUD-Operationen direkt aus dem Frontend, ohne REST API

---

## Tech Stack

| Layer | Technologie |
|---|---|
| Framework | Next.js 16 (App Router) |
| Sprache | TypeScript |
| Styling | TailwindCSS |
| Datenbank | SQLite |
| ORM | Prisma 7 + libSQL Adapter |
| Rendering | Server Components + Client Components |

---

## Datenbankmodell

```
Run (1) ──── (n) Comment
```

- **Run** — Trainingslauf mit Datum, Distanz, Dauer, Pace und Kategorie
- **Comment** — Notizen zu einem Lauf (Relation: ein Lauf hat viele Kommentare)

---

## Projektstruktur

```
app/
├── layout.tsx          Root Layout mit Navigation
├── page.tsx            Startseite
├── action.ts           Server Actions (CRUD via Prisma)
├── about/
│   └── page.tsx        Über-Seite
├── items/
│   ├── page.tsx        Lauf-Übersicht (Server Component)
│   ├── new/
│   │   └── page.tsx    Neuer Lauf
│   └── [id]/
│       └── page.tsx    Lauf-Detailseite
├── components/
│   ├── FilterBar.tsx   Kategorie-Filter (Client Component)
│   ├── AddRunForm.tsx  Formular (Client Component)
│   ├── ItemCard.tsx    Lauf-Karte
│   └── DeleteButton.tsx Löschen (Client Component)
└── lib/
    ├── types.ts        TypeScript-Typen
    └── prisma.ts       Prisma Client Instanz
prisma/
├── schema.prisma       Datenbankschema
└── seed.ts             Testdaten
```

---

## Setup

```bash
git clone https://github.com/benditstr/marathon-training-tracker.git
cd marathon-training-tracker
npm install
```

Datenbank einrichten:

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

App starten:

```bash
npm run dev -- -p 3001
```

Öffne `http://localhost:3001`

---

## Nützliche Befehle

| Befehl | Beschreibung |
|--------|-------------|
| `npm run dev -- -p 3001` | Dev-Server starten |
| `npx prisma migrate dev` | Migration ausführen |
| `npx prisma db seed` | Testdaten einfügen |
| `npx prisma studio` | Datenbank im Browser ansehen |
| `npm run lint` | Linting |

---

<p align="center">Entwickelt im Rahmen des Media Engineering Studiums · Nürnberg</p>
