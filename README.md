# Eskee Walker Academy — landing page

Ad landing page for Eskee Walker Academy. Visitors read about the courses and submit an enquiry form.

```
Eskee-landing/
├── frontend/   React + Vite + TypeScript (the landing page)
└── backend/    FastAPI + SQLite (receives POST /api/leads, stores and exports leads)
```

## Frontend

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in frontend/dist
```

- All copy, courses, prices, mentors, testimonials and FAQ live in `frontend/src/content/site.ts`. Everything marked `TODO` there is placeholder content.
- Brand tokens (dark / paper / lime / olive) are in `frontend/src/styles/global.css`. Web type is Plus Jakarta Sans with Instrument Serif italic for one accent phrase per headline.
- Images live in `frontend/public/images/`. `hero.jpg`, `course-marketing.jpg` and `course-video.jpg` were AI-generated for this page; `course-brand.jpg` and `community.jpg` are Unsplash stock. The AI course card uses a drawn SVG. Mentor cards show initials until real photos are added via the `photo` field in `site.ts`.
- The form posts JSON to `/api/leads`. In dev, Vite proxies `/api` to `http://127.0.0.1:8000` (FastAPI). If the backend is not running, dev builds simulate a success so the UI can be reviewed.
- UTM parameters on the ad URL (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`) are captured and sent with each lead.
- Copy `frontend/.env.example` to `frontend/.env` to set `VITE_API_URL` (production backend URL) and `VITE_WHATSAPP_NUMBER`.

## Backend

```bash
cd backend
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
cp .env.example .env        # then fill in what you need
.venv/bin/uvicorn app.main:app --reload --port 8000
```

Endpoints:

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/leads` | Called by the landing page form. Validates, stores in SQLite, dedupes the same phone within 10 minutes, optionally emails you. |
| GET | `/api/leads` | JSON list of leads. Requires header `X-Admin-Token` matching `ADMIN_TOKEN`. |
| GET | `/api/leads.csv` | Same as above as a CSV download. |
| GET | `/api/health` | Liveness check. |
| GET | `/docs` | Interactive API docs (FastAPI). |

Leads are stored in `backend/data/leads.db` (SQLite, git-ignored). Set `ADMIN_TOKEN` in `backend/.env` to enable the export endpoints, and the `SMTP_*` / `NOTIFY_*` values to get an email per lead. `CORS_ORIGINS` must include the domain the landing page is served from in production.

Example export:

```bash
curl -H "X-Admin-Token: $ADMIN_TOKEN" http://127.0.0.1:8000/api/leads.csv -o leads.csv
```

## Lead payload (what the backend receives)

```json
{
  "name": "string",
  "phone": "string",
  "email": "string",
  "course": "digital-marketing | content-video | ai-for-business | brand-strategy | not-sure",
  "city": "string",
  "consent": true,
  "source": {
    "page": "/",
    "referrer": "",
    "utm_source": "meta",
    "utm_medium": "paid",
    "utm_campaign": "...",
    "utm_content": "...",
    "utm_term": "..."
  }
}
```

## Deployment

One Docker image serves both the page and the API: the `Dockerfile` builds the React app, then runs FastAPI, which serves `frontend/dist` on `/` and the API on `/api`. Any host that builds Dockerfiles works (Render, Railway, Fly.io, a VPS with Docker).

### VPS (Docker Compose + Caddy, automatic HTTPS)

Everything lives in `deploy/`. Works on Ubuntu 22.04/24.04 or Debian 12; 1 vCPU and 1 GB RAM is plenty.

1. **DNS first.** Point an A record for your domain (and `www`) at the VPS IP. Caddy needs this to get the certificate.
2. **On the server, as root:**
   ```bash
   curl -fsSL https://raw.githubusercontent.com/eskeewalkerstrategies-droid/ESKEE-ACADEMY/main/deploy/setup-vps.sh | sudo bash
   ```
   This installs Docker, opens ports 22/80/443, clones the repo to `/var/www/company/eskee-academy`, and creates `deploy/.env` with a random `ADMIN_TOKEN`.
3. **Fill in the env file:**
   ```bash
   sudo nano /var/www/company/eskee-academy/deploy/.env
   ```
   Set `DOMAIN` and `ACME_EMAIL`. Add the `SMTP_*` / `NOTIFY_*` values if you want an email per lead.
4. **Start it:**
   ```bash
   cd /var/www/company/eskee-academy/deploy && sudo docker compose up -d --build
   ```
   The first build takes a few minutes. Then open `https://your-domain` and submit a test enquiry.
5. **Day to day:**
   - Deploy a new commit: `sudo /var/www/company/eskee-academy/deploy/update.sh`
   - Logs: `cd /var/www/company/eskee-academy/deploy && sudo docker compose logs -f app`
   - Download leads: `curl -H "X-Admin-Token: <token>" https://your-domain/api/leads.csv -o leads.csv`
   - Nightly backup of the leads database: `echo "0 3 * * * root /var/www/company/eskee-academy/deploy/backup.sh" | sudo tee /etc/cron.d/academy-backup`

Leads are stored in the `leads-data` Docker volume, so they survive rebuilds and restarts. `backup.sh` copies a consistent snapshot into `deploy/backups/`.

#### Shared server that already runs nginx

If nginx already owns ports 80/443 (other sites on the same VPS), skip Caddy. The app runs on `127.0.0.1:8010` and nginx proxies the domain to it:

```bash
sudo nano /var/www/company/eskee-academy/deploy/.env       # set DOMAIN, ACME_EMAIL (APP_PORT if 8010 is taken)
cd /var/www/company/eskee-academy/deploy && sudo ./install-nginx-site.sh
```

That starts the container, writes `/etc/nginx/sites-available/eskee-academy` from `nginx-site.conf.template`, enables it, and runs `certbot --nginx` for the certificate. `update.sh` detects this mode on later deploys.

### Render (alternative, click-through)

1. Push this repo to GitHub.
2. In Render: **New +** > **Blueprint**, pick the repo. Render reads `render.yaml`, builds the image and deploys it with a 1 GB disk mounted at `/app/backend/data` so leads survive redeploys.
3. In the service's **Environment** tab, fill in `SMTP_*` and `NOTIFY_*` if you want an email per lead. `ADMIN_TOKEN` is generated for you; copy it to download leads:
   ```bash
   curl -H "X-Admin-Token: <token>" https://<your-service>.onrender.com/api/leads.csv -o leads.csv
   ```
4. Add your domain under **Settings** > **Custom Domains**, then point the ad campaigns at it.

### Any Docker host

```bash
docker build -t eskee-academy .
docker run -p 8000:8000 -v academy-data:/app/backend/data -e ADMIN_TOKEN=change-me eskee-academy
```

Environment variables: `ADMIN_TOKEN`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `NOTIFY_FROM`, `NOTIFY_TO`, and optionally `PORT` (default 8000). `STATIC_DIR` and `DATABASE_PATH` are preset in the image.

### Running the production build locally (no Docker)

```bash
cd frontend && npm run build && cd ..
cd backend && .venv/bin/uvicorn app.main:app --port 8000
# open http://127.0.0.1:8000
```

### Before going live

- Replace every `TODO` in `frontend/src/content/site.ts` with real courses, prices, dates, stats, mentors and testimonials.
- Set the real phone number, email and address in the same file, and `VITE_WHATSAPP_NUMBER` in `frontend/.env` if the WhatsApp number differs.
- Add the Meta Pixel / Google tag to `frontend/index.html` so ad platforms can see the form submission as a conversion.
