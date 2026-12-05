"""Optional email notification for new leads. Silently disabled unless SMTP is configured."""

from __future__ import annotations

import logging
import smtplib
from email.message import EmailMessage

from .config import settings
from .schemas import LeadIn

log = logging.getLogger("academy.notify")

COURSE_NAMES = {
    "digital-marketing": "Digital Marketing & Growth",
    "content-video": "Content Creation & Video Editing",
    "ai-for-business": "AI Tools for Business",
    "brand-strategy": "Brand & Social Media Strategy",
    "not-sure": "Not sure yet",
}


def send_lead_email(lead_id: int, lead: LeadIn) -> None:
    if not settings.email_enabled:
        return
    msg = EmailMessage()
    msg["Subject"] = f"New academy lead #{lead_id}: {lead.name} · {COURSE_NAMES.get(lead.course, lead.course)}"
    msg["From"] = settings.notify_from
    msg["To"] = ", ".join(settings.notify_to)
    src = lead.source
    msg.set_content(
        "\n".join(
            [
                f"Name:    {lead.name}",
                f"Phone:   {lead.phone}",
                f"Email:   {lead.email or '-'}",
                f"City:    {lead.city or '-'}",
                f"Course:  {COURSE_NAMES.get(lead.course, lead.course)}",
                "",
                f"Page:     {src.page}",
                f"Referrer: {src.referrer or '-'}",
                f"UTM:      {src.utm_source or '-'} / {src.utm_medium or '-'} / {src.utm_campaign or '-'}"
                f" / {src.utm_content or '-'} / {src.utm_term or '-'}",
            ]
        )
    )
    try:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as smtp:
            smtp.starttls()
            if settings.smtp_user:
                smtp.login(settings.smtp_user, settings.smtp_password)
            smtp.send_message(msg)
    except Exception:  # noqa: BLE001 - never let a notification failure break lead capture
        log.exception("Lead #%s saved but notification email failed", lead_id)
