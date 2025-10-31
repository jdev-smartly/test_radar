Beagle Radar – MRMS RALA Weather Radar

This is a professional full‑stack TypeScript project that displays the latest MRMS Reflectivity at Lowest Altitude (RALA) on an interactive map.

Apps
- Backend: Fastify + TypeScript (apps/backend)
- Frontend: React + Vite + TypeScript (apps/frontend)

Scripts
- npm run dev – run backend and frontend together
- npm run build – build backend and frontend
- npm run start – start backend API only

Development
1. Install Node.js 18+ and run: npm install
2. Start dev: npm run dev
3. Frontend: http://localhost:5173, Backend: http://localhost:8080

Deployment
Target: Render.com (backend web service, frontend static site).

Render setup
- Use the provided `render.yaml` and connect your repo to Render.
- Backend: Node service will build `@radar/backend` and run on `PORT`.
- Frontend: Static site builds `@radar/frontend` and serves `apps/frontend/dist`.
- `VITE_API_BASE` is injected to the static site and should point to the backend base URL.

