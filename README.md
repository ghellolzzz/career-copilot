# Career Copilot (MVP scaffold)

Stack: Node.js/Express backend (controllers/routes/models/public/app.js), Supabase, Stripe, OpenAI; React + Tailwind front-end (Vite); deploy to Vercel.

## Setup
1) Backend
```
cd backend
npm install
cp .env.example .env   # fill Supabase, Stripe, OpenAI keys
npm run dev
```

2) Frontend
```
cd frontend
npm install
npm run dev
```

Add `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:4000
```

Run `backend/sql/001_applications.sql` in Supabase SQL editor to create the applications table and RLS policies.
Run `backend/sql/002_resume_analyses.sql` in Supabase SQL editor to create the resume analysis table and RLS policies.
Resume uploads accept PDF only, with a max file size of 10MB.

### Use Ollama locally (free)
1. Install Ollama from https://ollama.com/download
2. Start Ollama app/service
3. Pull a model:
```
ollama pull llama3.1:8b
```
4. In `backend/.env`:
```
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_MODEL=llama3.1:8b
```
5. Restart backend with `npm run dev`

## Structure
- backend/app.js — Express entry, routes mounted under /api.
- backend/routes/* — route definitions.
- backend/controllers/* — request handlers.
- backend/services/* — Stripe + OpenAI helpers.
- backend/middleware/* — auth + Pro gating.
- backend/models/supabaseClient.js — Supabase admin client.
- frontend/src/pages/* — screens (dashboard, apps, checklist, bots, auth, settings).
- frontend/src/components/* — layout + cards; Tailwind styling.

## Notes
- Auth tokens: backend expects `Authorization: Bearer <supabase-jwt>`.
- AI + billing routes are Pro-gated; wire mockAuth in `frontend/src/App.jsx` to real state.
- Resume bot uses pdf-parse; limit 3MB; update model name as needed.
- Stripe webhook mounted at `/api/billing/webhook` — add signature verification in production.
- Supabase RLS policies must enforce user_id scoping on all tables listed in the plan.
