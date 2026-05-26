<p align="center">
  <img src="https://img.shields.io/badge/Runtime-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/Language-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Framework-Express-000000?style=for-the-badge&logo=express&logoColor=white"/>
  <img src="https://img.shields.io/badge/API-Strava-FC4C02?style=for-the-badge&logo=strava&logoColor=white"/>
  <img src="https://img.shields.io/badge/Auth-OAuth%202.0-4285F4?style=for-the-badge&logo=auth0&logoColor=white"/>
</p>

<h1 align="center">Marathon Training Tracker</h1>
<p align="center">A full-stack training dashboard that connects to Strava via OAuth 2.0 to visualize real running data — built for a Multimedia Applications course project.</p>

---

## Overview

Marathon Training Tracker is a web application that authenticates with Strava and pulls a user's actual training activities to display a structured training dashboard. Built with a Node.js/Express backend and a TypeScript-typed frontend, it demonstrates a complete OAuth 2.0 integration flow, REST API consumption, and data visualization in the browser.

The project uses real Garmin watch data synchronized to Strava, making it a genuine training companion rather than a demo with mock data.

---

## Features

- **Strava OAuth 2.0** — Full authorization flow with token exchange and refresh
- **Live Activity Feed** — Fetches real runs from the authenticated Strava account
- **Training Dashboard** — Weekly mileage, pace trends, and session breakdown
- **TypeScript Throughout** — Typed models for Strava API responses and domain entities
- **REST API Backend** — Express server with clean route/controller separation

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Language | TypeScript |
| Backend Framework | Express.js |
| Authentication | OAuth 2.0 (Strava) |
| External API | Strava API v3 |
| Frontend | HTML / CSS / Vanilla TS |
| Build Tool | ts-node / tsc |
| Data Source | Real Garmin GPS watch via Strava sync |

---

## Architecture

```
Client (Browser)
      │  HTTP
      ▼
Express Server (Node.js / TypeScript)
      ├── /auth/strava       → OAuth initiation
      ├── /auth/callback     → Token exchange
      └── /api/activities    → Fetch & transform Strava data
              │
              ▼
        Strava API v3
        (access_token, activity streams)
```

The server acts as a secure middleware — the Strava access token is never exposed to the client. All API calls are proxied through the backend.

---

## Getting Started

### Prerequisites
- Node.js 18+
- A Strava account + registered API application at [strava.com/settings/api](https://www.strava.com/settings/api)

### Setup

```bash
git clone https://github.com/benditstr/marathon-training-tracker.git
cd marathon-training-tracker
npm install
```

Create a `.env` file:

```env
STRAVA_CLIENT_ID=your_client_id
STRAVA_CLIENT_SECRET=your_client_secret
STRAVA_REDIRECT_URI=http://localhost:3000/auth/callback
SESSION_SECRET=your_session_secret
PORT=3000
```

```bash
npm run dev
```

Visit `http://localhost:3000` → click **Connect with Strava** → authorize → view your dashboard.

---

## OAuth Flow

```
1. User clicks "Connect with Strava"
2. Redirect to Strava authorization endpoint
3. User grants permission
4. Strava redirects back with ?code=...
5. Server exchanges code for access_token + refresh_token
6. Tokens stored in session
7. Subsequent API calls use access_token
8. Automatic token refresh on expiry
```

---

## What I Learned

- Implementing a complete OAuth 2.0 flow from scratch without a library
- Structuring a TypeScript Node.js project with proper type definitions for external APIs
- Handling token lifecycle (expiry, refresh) server-side securely
- Working with real GPS activity data and transforming it for visualization
- Full-stack project architecture across a 4-practical course roadmap

---

## Status

Developed across a structured 4-practical roadmap for a Multimedia Applications university course. Core OAuth integration and dashboard are complete.

---

<p align="center">Made with 🏃 during Media Engineering studies · Nuremberg, Germany</p>
