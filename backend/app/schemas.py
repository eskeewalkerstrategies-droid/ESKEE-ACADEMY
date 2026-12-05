"""Request and response models. The LeadIn shape matches what the React form posts."""

from __future__ import annotations

import re
from datetime import datetime
from typing import Literal

from pydantic import BaseModel, EmailStr, Field, field_validator

COURSES = (
    "digital-marketing",
    "content-video",
    "ai-for-business",
    "brand-strategy",
    "not-sure",
)
CourseId = Literal[COURSES]  # type: ignore[valid-type]

PHONE_RE = re.compile(r"^\+?\d[\d\s\-]{7,14}\d$")


class LeadSource(BaseModel):
    page: str = Field(default="/", max_length=512)
    referrer: str = Field(default="", max_length=2048)
    utm_source: str | None = Field(default=None, max_length=256)
    utm_medium: str | None = Field(default=None, max_length=256)
    utm_campaign: str | None = Field(default=None, max_length=256)
    utm_content: str | None = Field(default=None, max_length=256)
    utm_term: str | None = Field(default=None, max_length=256)


class LeadIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=8, max_length=24)
    # The compact enquiry bar does not collect email, so it is optional here.
    email: EmailStr | Literal[""] | None = None
    course: CourseId
    city: str = Field(default="", max_length=120)
    consent: bool = True
    source: LeadSource = Field(default_factory=LeadSource)

    @field_validator("name", "city")
    @classmethod
    def _strip(cls, v: str) -> str:
        return " ".join(v.split())

    @field_validator("phone")
    @classmethod
    def _phone(cls, v: str) -> str:
        v = v.strip()
        if not PHONE_RE.match(v):
            raise ValueError("Enter a valid phone number.")
        return v

    @field_validator("consent")
    @classmethod
    def _consent(cls, v: bool) -> bool:
        if not v:
            raise ValueError("We need your permission to contact you.")
        return v


class LeadOut(BaseModel):
    id: int
    created_at: datetime
    name: str
    phone: str
    email: str
    course: str
    city: str
    consent: bool
    page: str
    referrer: str
    utm_source: str | None
    utm_medium: str | None
    utm_campaign: str | None
    utm_content: str | None
    utm_term: str | None
    ip: str | None
    user_agent: str | None


class LeadCreated(BaseModel):
    ok: bool = True
    id: int
    message: str = "Thanks. A mentor will call you within 24 hours."
