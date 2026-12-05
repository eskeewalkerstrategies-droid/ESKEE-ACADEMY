"""Eskee Walker Academy lead API.

    POST /api/leads          create a lead (called by the landing page form)
    GET  /api/leads          list leads as JSON   (requires X-Admin-Token)
    GET  /api/leads.csv      download leads as CSV (requires X-Admin-Token)
    GET  /api/health         liveness check
"""

from __future__ import annotations

import csv
import io
import logging
from contextlib import asynccontextmanager

from pathlib import Path

from fastapi import BackgroundTasks, Depends, FastAPI, Header, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles

from . import db
from .config import settings
from .notify import send_lead_email
from .schemas import LeadCreated, LeadIn, LeadOut

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
log = logging.getLogger("academy")


@asynccontextmanager
async def lifespan(_: FastAPI):
    db.init_db()
    log.info("Leads database at %s", settings.database_path)
    log.info("Email notifications %s", "enabled" if settings.email_enabled else "disabled")
    yield


app = FastAPI(title="Eskee Walker Academy API", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "X-Admin-Token"],
)


def require_admin(x_admin_token: str | None = Header(default=None)) -> None:
    if not settings.admin_token:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="Export is disabled. Set ADMIN_TOKEN to enable it.")
    if x_admin_token != settings.admin_token:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, detail="Invalid admin token.")


def client_ip(request: Request) -> str | None:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else None


@app.get("/api/health")
def health() -> dict:
    return {"ok": True}


@app.post("/api/leads", response_model=LeadCreated, status_code=status.HTTP_201_CREATED)
def create_lead(lead: LeadIn, request: Request, background: BackgroundTasks) -> LeadCreated:
    if db.recent_duplicate(lead.phone):
        # Same number within the last few minutes: treat as success without a second row,
        # so a double submit or refresh does not create duplicate follow-ups.
        log.info("Duplicate lead ignored for phone ending %s", lead.phone[-4:])
        return LeadCreated(id=0, message="We already have your request. A mentor will call you within 24 hours.")

    lead_id = db.insert_lead(lead, ip=client_ip(request), user_agent=request.headers.get("user-agent"))
    log.info("Lead #%s saved: %s (%s)", lead_id, lead.name, lead.course)
    background.add_task(send_lead_email, lead_id, lead)
    return LeadCreated(id=lead_id)


@app.get("/api/leads", response_model=list[LeadOut], dependencies=[Depends(require_admin)])
def list_leads(limit: int = 500, offset: int = 0) -> list[dict]:
    return db.list_leads(limit=min(max(limit, 1), 5000), offset=max(offset, 0))


@app.get("/api/leads.csv", dependencies=[Depends(require_admin)])
def export_csv() -> StreamingResponse:
    rows = db.list_leads(limit=5000)
    buf = io.StringIO()
    fields = list(LeadOut.model_fields.keys())
    writer = csv.DictWriter(buf, fieldnames=fields, extrasaction="ignore")
    writer.writeheader()
    for r in rows:
        writer.writerow(r)
    buf.seek(0)
    return StreamingResponse(
        iter([buf.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": 'attachment; filename="leads.csv"'},
    )


# ---------------------------------------------------------------------------
# Serve the built landing page (frontend/dist) from the same process so a
# single service hosts both the page and the API. In dev, Vite serves the page
# itself and this block is skipped because dist/ does not exist.
# ---------------------------------------------------------------------------
STATIC_DIR = Path(settings.static_dir) if settings.static_dir else None

if STATIC_DIR and (STATIC_DIR / "index.html").exists():
    app.mount("/assets", StaticFiles(directory=STATIC_DIR / "assets"), name="assets")

    @app.get("/{path:path}", include_in_schema=False)
    def spa(path: str) -> FileResponse:
        if path.startswith("api/"):
            raise HTTPException(status.HTTP_404_NOT_FOUND)
        candidate = (STATIC_DIR / path).resolve()
        if path and candidate.is_file() and STATIC_DIR.resolve() in candidate.parents:
            return FileResponse(candidate)
        return FileResponse(STATIC_DIR / "index.html")

    log.info("Serving landing page from %s", STATIC_DIR)
