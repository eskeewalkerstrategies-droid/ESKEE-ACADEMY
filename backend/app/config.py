"""Settings read from environment variables (and a local .env file if present)."""

from __future__ import annotations

import os
from dataclasses import dataclass, field
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent


def _load_dotenv(path: Path) -> None:
    """Tiny .env loader so we do not need python-dotenv. Does not override real env vars."""
    if not path.exists():
        return
    for raw in path.read_text().splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        os.environ.setdefault(key, value)


_load_dotenv(BASE_DIR / ".env")


@dataclass(frozen=True)
class Settings:
    database_path: Path = field(
        default_factory=lambda: (BASE_DIR / os.getenv("DATABASE_PATH", "data/leads.db")).resolve()
    )
    cors_origins: list[str] = field(
        default_factory=lambda: [
            o.strip()
            for o in os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
            if o.strip()
        ]
    )
    admin_token: str = field(default_factory=lambda: os.getenv("ADMIN_TOKEN", "").strip())
    # Folder with the built frontend (index.html + assets/). Empty disables static serving.
    static_dir: str = field(
        default_factory=lambda: os.getenv("STATIC_DIR", str((BASE_DIR.parent / "frontend" / "dist").resolve()))
    )

    smtp_host: str = field(default_factory=lambda: os.getenv("SMTP_HOST", "").strip())
    smtp_port: int = field(default_factory=lambda: int(os.getenv("SMTP_PORT", "587") or 587))
    smtp_user: str = field(default_factory=lambda: os.getenv("SMTP_USER", "").strip())
    smtp_password: str = field(default_factory=lambda: os.getenv("SMTP_PASSWORD", ""))
    notify_from: str = field(default_factory=lambda: os.getenv("NOTIFY_FROM", "").strip())
    notify_to: list[str] = field(
        default_factory=lambda: [a.strip() for a in os.getenv("NOTIFY_TO", "").split(",") if a.strip()]
    )

    @property
    def email_enabled(self) -> bool:
        return bool(self.smtp_host and self.notify_from and self.notify_to)


settings = Settings()
