"""SQLite storage for leads. Standard library only, no ORM."""

from __future__ import annotations

import sqlite3
from contextlib import contextmanager
from datetime import datetime, timezone
from typing import Iterator

from .config import settings
from .schemas import LeadIn

SCHEMA = """
CREATE TABLE IF NOT EXISTS leads (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at    TEXT    NOT NULL,
    name          TEXT    NOT NULL,
    phone         TEXT    NOT NULL,
    email         TEXT    NOT NULL DEFAULT '',
    course        TEXT    NOT NULL,
    city          TEXT    NOT NULL DEFAULT '',
    consent       INTEGER NOT NULL DEFAULT 1,
    page          TEXT    NOT NULL DEFAULT '/',
    referrer      TEXT    NOT NULL DEFAULT '',
    utm_source    TEXT,
    utm_medium    TEXT,
    utm_campaign  TEXT,
    utm_content   TEXT,
    utm_term      TEXT,
    ip            TEXT,
    user_agent    TEXT
);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads (created_at);
CREATE INDEX IF NOT EXISTS idx_leads_phone ON leads (phone);
"""


def init_db() -> None:
    settings.database_path.parent.mkdir(parents=True, exist_ok=True)
    with connect() as conn:
        conn.executescript(SCHEMA)


@contextmanager
def connect() -> Iterator[sqlite3.Connection]:
    conn = sqlite3.connect(settings.database_path, timeout=10)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def insert_lead(lead: LeadIn, ip: str | None, user_agent: str | None) -> int:
    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    with connect() as conn:
        cur = conn.execute(
            """
            INSERT INTO leads (
                created_at, name, phone, email, course, city, consent,
                page, referrer, utm_source, utm_medium, utm_campaign, utm_content, utm_term,
                ip, user_agent
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                now,
                lead.name,
                lead.phone,
                lead.email or "",
                lead.course,
                lead.city,
                1 if lead.consent else 0,
                lead.source.page,
                lead.source.referrer,
                lead.source.utm_source,
                lead.source.utm_medium,
                lead.source.utm_campaign,
                lead.source.utm_content,
                lead.source.utm_term,
                ip,
                (user_agent or "")[:512] or None,
            ),
        )
        return int(cur.lastrowid)


def recent_duplicate(phone: str, within_minutes: int = 10) -> bool:
    """True if the same phone number submitted a lead very recently (double-click / refresh guard)."""
    with connect() as conn:
        row = conn.execute(
            "SELECT created_at FROM leads WHERE phone = ? ORDER BY id DESC LIMIT 1", (phone,)
        ).fetchone()
    if not row:
        return False
    last = datetime.fromisoformat(row["created_at"])
    return (datetime.now(timezone.utc) - last).total_seconds() < within_minutes * 60


def list_leads(limit: int = 500, offset: int = 0) -> list[dict]:
    with connect() as conn:
        rows = conn.execute(
            "SELECT * FROM leads ORDER BY id DESC LIMIT ? OFFSET ?", (limit, offset)
        ).fetchall()
    return [dict(r) | {"consent": bool(r["consent"])} for r in rows]
