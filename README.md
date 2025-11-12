# Assessment Project — Web Development Intern

This package contains a small, ready-to-run project fulfilling the assessment requirements:
- Two responsive single-page landing pages (frontend/)
- Lead form integrated to a Pipedream endpoint (client-side) and backend fallback (server-side) 
- Simple Express backend exposing APIs that return nested JSONs (backend/)
- Mock JSON files for offline demo and brochure placeholders

Files were organized to be human-friendly (clear names, inline comments). The implementation follows the assessment brief provided by the company. Source doc: see attached in your workspace. fileciteturn0file0

---

## Quick demo (locally)

### Frontend
Open `frontend/lp1.html` and `frontend/lp2.html` in a browser. They use `api-mock.json` files bundled with the frontend for fee modal and a placeholder PDF for brochures.

**To connect to Pipedream**
1. Create a Pipedream HTTP endpoint.
2. Replace `REPLACE_WITH_YOUR_PIPEDREAM_URL` string inside `frontend/lp1.html` and `frontend/lp2.html` with your Pipedream URL.
3. Submit the lead form — the form will POST JSON directly to your Pipedream endpoint.

### Backend (optional)
1. Node 14+ recommended. From the `backend/` folder:
   ```bash
   npm install
   PIPEDREAM_URL=<your pipedream url> npm start
   ```
2. Backend endpoints:
   - `GET /api/universities` — list of universities (nested JSON)
   - `GET /api/universities/:id` — detailed nested JSON
   - `POST /api/leads` — accept lead, store in-memory and forward to Pipedream if env var set
   - `GET /api/leads` — inspect collected leads

### Deployment suggestions
- Frontend: Deploy `frontend/` folder as static site on Vercel or Netlify (both have free tiers and provide SSL).
- Backend: Deploy Node server on Render / Railway / Fly / Render's free tier and set `PIPEDREAM_URL` env var.
- Alternatively, host both frontend and backend as separate projects on Vercel (frontend as static, backend as serverless functions) or use Render for backend and Netlify for frontend.

---

## Notes to assessor / hiring team
- The project is intentionally small and straightforward to review.
- Data is mocked for demo; replace mocks with production data or CMS if needed.
- In-memory leads storage is for demo only — switch to proper DB (Postgres/Mongo) if you intend to keep leads.

---

## What to submit
- Provide your landing page URLs (after you deploy)
- Provide Drive link of this project folder (zipped) — the zip is included with this package at `/mnt/data/assessment_project.zip`

Good luck — built to be human-readable and quick to review.
