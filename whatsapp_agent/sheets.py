import logging
import re
import threading
from datetime import datetime, timezone

import gspread
from google.oauth2.service_account import Credentials

import config

log = logging.getLogger(__name__)

SCOPES = [
    "https://www.googleapis.com/auth/spreadsheets",
    "https://www.googleapis.com/auth/drive.readonly",
]

FORM_RESPONSES_TAB = "Form Responses"
BOOKINGS_TAB = "Bookings"
PHONE_COLUMN_HEADER = "Phone Number"

_client: gspread.Client | None = None
_lock = threading.Lock()


def _get_spreadsheet() -> gspread.Spreadsheet:
    global _client
    with _lock:
        if _client is None:
            creds = Credentials.from_service_account_file(
                config.GOOGLE_CREDENTIALS_JSON, scopes=SCOPES
            )
            _client = gspread.authorize(creds)
    return _client.open_by_key(config.GOOGLE_SHEET_ID)


def _normalise_phone(phone: str) -> str:
    """Strip all non-digit characters and return the last 10 digits."""
    digits = re.sub(r"\D", "", phone)
    return digits[-10:] if len(digits) >= 10 else digits


def check_form_submission(phone: str) -> bool:
    """Return True if a form response matching phone exists in the sheet."""
    try:
        sheet = _get_spreadsheet().worksheet(FORM_RESPONSES_TAB)
        records = sheet.get_all_records()
    except gspread.exceptions.APIError as exc:
        log.warning("Sheets API error while checking submission: %s", exc)
        raise

    normalised = _normalise_phone(phone)
    for row in records:
        row_phone = str(row.get(PHONE_COLUMN_HEADER, ""))
        if _normalise_phone(row_phone) == normalised:
            return True
    return False


def log_availability(phone: str, domain: int, availability: str) -> None:
    """Append a booking row to the Bookings sheet tab."""
    try:
        sheet = _get_spreadsheet().worksheet(BOOKINGS_TAB)
    except gspread.exceptions.WorksheetNotFound:
        spreadsheet = _get_spreadsheet()
        sheet = spreadsheet.add_worksheet(title=BOOKINGS_TAB, rows=1000, cols=4)
        sheet.append_row(["Timestamp", "Phone", "Domain", "Availability"])

    timestamp = datetime.now(timezone.utc).isoformat()
    domain_label = config.DOMAIN_LABELS.get(domain, str(domain))
    sheet.append_row([timestamp, phone, domain_label, availability])
    log.info("Logged availability for %s: %s", phone, availability)
