# Trip Sync

A trip planner for groups. Name the trip, pick a destination, and set when you want to arrive.

This repository is proprietary. Viewing it does not grant any rights. You may not copy, modify, or reuse the code without written permission from Two-Fold Labs. See [LICENSE](LICENSE).

## What it does today

- Create a trip with a name, destination, and arrival time
- Search destinations with Google Places
- Invite friends with a trip code or join link; they preview the trip before joining
- See live and upcoming trips on the home page, and upcoming and past trips in My Trips, filtered by role
- Start as a guest, with no account required

## Stack

| Layer | Tech |
| --- | --- |
| App | React 19, TypeScript, Vite, MUI, Tailwind CSS |
| API | Node.js, Express 5, TypeScript, PostgreSQL |
| Maps | Google Maps and Places |

The frontend lives in `frontend/`. The API lives in `backend/`.

## Run locally

You need Node.js 20.19+ or 22.12+, a local PostgreSQL database, and a Google Cloud API key with Places and Maps JavaScript enabled.

### API

```bash
cd backend
cp .env.example .env
```

Set `DATABASE_URL`, `GOOGLE_API_KEY`, and `JWT_SECRET` in `backend/.env`. `PORT` (default 3000) and `OVERDUE_GRACE_HOURS` (hours after `arrive_by` before a trip counts as overdue, 0–168, default 12) are optional. Then:

```bash
npm install
npm run migrate -- up
npm run dev
```

The API listens on `http://localhost:3000`.

### App

```bash
cd frontend
cp .env.example .env
```

Set `VITE_GOOGLE_MAPS_API_KEY` in `frontend/.env`. `VITE_API_BASE_URL` can stay `/api`. Then:

```bash
npm install
npm run dev
```

Vite proxies `/api` to the backend. Open the URL it prints, usually `http://localhost:5173`.

## License

Copyright (c) 2026 Two-Fold Labs. All rights reserved.

This is not open source. Contact Two-Fold Labs if you need permission to use this code.
