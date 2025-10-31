# Beagle Radar – MRMS RALA Weather Radar

This is a professional full‑stack TypeScript project that displays the latest MRMS Reflectivity at Lowest Altitude (RALA) on an interactive map.

## ⚠️ Important: US-Only Service

**The map is bounded to the United States because the MRMS service only supports the US.** The interactive map is restricted to US geographic bounds (including surrounding areas like Canada, Mexico, and the Caribbean for context), and the radar data overlay only displays weather information for the continental United States (CONUS) where MRMS data is available.

## Apps

- **Backend**: Fastify + TypeScript (`apps/backend`)
- **Frontend**: React + Vite + TypeScript (`apps/frontend`)

## Scripts

- `npm run dev` – Run backend and frontend together
- `npm run build` – Build backend and frontend
- `npm run start` – Start backend API only

## Development

1. Install Node.js 18+ and run: `npm install`
2. Start dev: `npm run dev`
3. Frontend: http://localhost:5173, Backend: http://localhost:8080

## Deployment

Target: Render.com (backend web service, frontend static site).

### Render setup

- Use the provided `render.yaml` and connect your repo to Render.
- Backend: Node service will build `@radar/backend` and run on `PORT`.
- Frontend: Static site builds `@radar/frontend` and serves `apps/frontend/dist`.
- `VITE_API_BASE` is injected to the static site and should point to the backend base URL.

