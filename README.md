# Event Day Tracker

A real-time, mobile-first agenda tracker for live events. Organizers update the status of each session as the day unfolds, and every connected device sees the change instantly. It is currently configured for **RACEx360 2026**, the Emerging Technology Conference hosted by REVA University (25 September 2026, Taj West End, Bengaluru), which runs sessions across three halls.

## Project Description

On event day, schedules slip. Sessions start late, get postponed, or swap slots, and attendees and volunteers need to know what is actually happening right now rather than what the printed agenda says.

Event Day Tracker keeps a single source of truth for the agenda. Each session records its planned time (`idealTime`), the time it actually started (`presentedTime`), a status, and a comment. When anyone saves an update, the change is broadcast over WebSockets to every open client, so no one needs to refresh.

The app opens on a swipe-up unlock screen, then shows the live tracker with a ticker of what is currently running in each hall.

## Features

- **Real-time sync:** updates are pushed to all clients via Socket.IO, backed by MongoDB Change Streams
- **Three-hall agenda:** sessions for Hall A, Hall B and Hall C, sorted by planned time, with an `ALL / HALL A / HALL B / HALL C` filter
- **Live status ticker:** shows the current session in each hall, based on the device clock and each session's planned start time
- **Status tracking:** every session is marked `on_time`, `delayed`, `postponed`, `swapped` or `not_started`
- **Inline editing:** expand any row to set the actual presented time, status and a comment, saved in a single update
- **Swipe-to-unlock landing screen:** a mobile-style lock screen with event title, date and venue
- **Auto-seeding:** if the `tasks` collection is empty on startup, the server loads the pre-built agenda automatically
- **Graceful fallbacks:**
  - With no `MONGODB_URI`, the server runs on an in-memory store
  - If the API is unreachable, the client falls back to an embedded seed agenda and applies edits locally
- **REST API** for reading and updating tasks (see below)

## Technologies Used

| Layer | Stack |
| --- | --- |
| Frontend | React 18, TypeScript, Vite 5, Tailwind CSS 3, lucide-react, socket.io-client |
| Backend | Node.js, Express 4, TypeScript, Socket.IO 4, CORS |
| Database | MongoDB Atlas via Mongoose 8 (Change Streams) |
| Tooling | ts-node, ts-node-dev, PostCSS, Autoprefixer |

## Project Structure

```
event-tracker/
├── client/                 # React + Vite frontend (dev server on port 3000)
│   └── src/
│       ├── components/     # Panel, TaskRow, TaskTicker, StatusPill, MicroLabel, CircuitTexture
│       ├── screens/        # UnlockScreen, TrackerScreen
│       ├── constants/      # Event config and embedded fallback agenda
│       └── types/          # Shared Task types
├── server/                 # Express + Socket.IO backend (port 5000)
│   └── src/
│       ├── models/Task.ts  # Mongoose schema
│       ├── data/seedData.ts# Event agenda seed
│       └── index.ts        # API routes, Socket.IO, Change Stream
├── scripts/seedData.ts     # Standalone script to reset and reseed the database
├── .env.example
└── package.json
```

## Prerequisites

- Node.js 18 or later and npm
- A MongoDB Atlas cluster (optional, but required for persistence and Change Streams, which need a replica set)

## Execution Instructions

### 1. Clone the repository

```bash
git clone https://github.com/ZainJawad06/event-tracker.git
cd event-tracker
```

### 2. Install dependencies

```bash
npm install
cd server && npm install
cd ../client && npm install
cd ..
```

### 3. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/event_tracker?retryWrites=true&w=majority
PORT=5000
```

If `MONGODB_URI` is left unset, the server still starts using an in-memory store. Data will not persist and real Change Streams will not be active.

### 4. (Optional) Seed the database

The server seeds an empty collection automatically on first start. To clear and reload the agenda manually:

```bash
npm run seed
```

This deletes existing tasks in the `tasks` collection before inserting the seed data.

### 5. Run in development

Open two terminals from the project root.

**Terminal 1: backend (http://localhost:5000)**

```bash
npm run dev:server
```

**Terminal 2: frontend (http://localhost:3000)**

```bash
npm run dev:client
```

Open http://localhost:3000, swipe up on the lock screen, and the tracker loads. Vite proxies `/api` and `/socket.io` to the backend, so no extra client configuration is needed. To see real-time sync, open the app in two browser windows and edit a session in one.

### 6. Production build

```bash
npm run build          # compiles server (tsc) and client (tsc + vite build)
cd server && npm start # runs the compiled server from dist/
```

The client build outputs to `client/dist`, which can be served by any static host. If you host the client separately from the API, point its `/api` and `/socket.io` requests at the backend URL.

## API Reference

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/tasks` | Returns all tasks sorted by `idealTime`. Optional filter: `?hall=Hall A` |
| `PATCH` | `/api/tasks/:id` | Updates `presentedTime`, `statusReason` and/or `comment`, and sets `updatedAt` |

`statusReason` must be one of `on_time`, `delayed`, `postponed`, `swapped`, `not_started`; anything else returns `400`.

**Socket.IO event:** the server emits `task:updated` with the full updated task document whenever a task is inserted or modified.

### Task schema

```ts
{
  taskTitle: string;
  teamLead: string;
  teamName: string;
  hall: 'Hall A' | 'Hall B' | 'Hall C';
  idealTime: string;            // "HH:mm" planned start
  presentedTime: string | null; // actual start
  statusReason: 'on_time' | 'delayed' | 'postponed' | 'swapped' | 'not_started';
  comment: string;
  updatedAt: Date | null;
}
```

## Customizing for Your Own Event

1. Edit `client/src/constants/eventConfig.ts` for the title, date, venue and hall names
2. Replace the agenda in `server/src/data/seedData.ts` (and `client/src/constants/initialTasks.ts` for the offline fallback)
3. Run `npm run seed` to load the new agenda

## Notes

- The server's CORS policy is open (`*`) for convenience. Restrict it before any public deployment.
- The update endpoint has no authentication, so anyone who can reach the API can edit task status. Add auth if the app is exposed beyond a trusted network.

## Git Activity Update

This project was updated as part of a Git and GitHub practical activity.

- Repository cloned using Git
- Feature branch created
- Source code modified
- Changes committed and merged into main