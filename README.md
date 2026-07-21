# GIS Learning Platform — Starter Scaffold

This scaffold contains:
- Next.js frontend (port 3000)
- FastAPI backend (port 8000)
- Postgres + PostGIS (port 5432)
- Content folder with sample lesson markdown

Quick start (requires Docker & Docker Compose):
1. Copy this repo to your machine.
2. From repo root run:
   docker compose up --build

3. Open:
   - Frontend: http://localhost:3000
   - Backend health: http://localhost:8000/health

Notes & next steps:
- The backend reads markdown lessons from /content/lessons. Add new markdown files there.
- Map page uses Leaflet + OSM tiles; to show Sentinel/L2 tiles, provide a tile server URL and uncomment raster layer in frontend/components/SimpleMap.js.
- To integrate Jupyter notebooks: add a JupyterHub or JupyterLite service and link notebook URLs in lesson markdown.
- To connect backend to Postgres/PostGIS, use DATABASE_URL in environment and add DB migrations / ORM as needed.

If you'd like, I can:
- Commit these files to a GitHub repo (give owner/repo).
- Add user auth, a simple lesson editor (markdown-based), and notebook auto-grading hooks next.
