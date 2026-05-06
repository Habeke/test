import logging

import gspread
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from apscheduler.triggers.interval import IntervalTrigger

import config
from conversation import (
    STATE_FORM_SENT,
    STATE_AWAITING_AVAILABILITY,
    get_all_in_state,
    set_state,
)
from whatsapp import send_message
from conversation import AVAILABILITY_PROMPT

log = logging.getLogger(__name__)

scheduler = AsyncIOScheduler()


def start_scheduler() -> None:
    scheduler.add_job(
        poll_form_submissions,
        trigger=IntervalTrigger(seconds=config.POLL_INTERVAL_SECONDS),
        id="form_poll",
        replace_existing=True,
        max_instances=1,
    )
    scheduler.start()
    log.info("Scheduler started — polling every %ds", config.POLL_INTERVAL_SECONDS)


def shutdown_scheduler() -> None:
    scheduler.shutdown(wait=False)
    log.info("Scheduler stopped")


async def poll_form_submissions() -> None:
    """Check Google Sheets for form submissions from users in FORM_SENT state."""
    from sheets import check_form_submission

    pending = get_all_in_state(STATE_FORM_SENT)
    if not pending:
        return

    log.info("Polling %d pending form submission(s)", len(pending))
    advanced = 0

    for phone, record in pending:
        try:
            submitted = check_form_submission(phone)
        except gspread.exceptions.APIError as exc:
            log.warning("Sheets API error for %s, will retry next cycle: %s", phone, exc)
            continue

        if submitted:
            set_state(phone, STATE_AWAITING_AVAILABILITY)
            try:
                send_message(to=f"whatsapp:{phone}", body=AVAILABILITY_PROMPT)
                advanced += 1
                log.info("Form submitted by %s — asked for availability", phone)
            except Exception as exc:
                log.error("Failed to send availability prompt to %s: %s", phone, exc)

    log.info("Poll complete: %d checked, %d advanced", len(pending), advanced)
