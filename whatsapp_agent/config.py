import os
from dotenv import load_dotenv

load_dotenv()


def _require(name: str) -> str:
    value = os.getenv(name)
    if not value:
        raise RuntimeError(f"Missing required environment variable: {name}")
    return value


TWILIO_ACCOUNT_SID = _require("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = _require("TWILIO_AUTH_TOKEN")
TWILIO_WHATSAPP_FROM = _require("TWILIO_WHATSAPP_FROM")

GOOGLE_SHEET_ID = _require("GOOGLE_SHEET_ID")
GOOGLE_CREDENTIALS_JSON = _require("GOOGLE_CREDENTIALS_JSON")

FORM_URL_UNIVERSITY = _require("FORM_URL_UNIVERSITY")
FORM_URL_LANGUAGE = _require("FORM_URL_LANGUAGE")
FORM_URL_FAMILY = _require("FORM_URL_FAMILY")

POLL_INTERVAL_SECONDS = int(os.getenv("POLL_INTERVAL_SECONDS", "120"))

FORM_URLS = {
    1: FORM_URL_UNIVERSITY,
    2: FORM_URL_LANGUAGE,
    3: FORM_URL_FAMILY,
}

DOMAIN_LABELS = {
    1: "University Students",
    2: "Language Schools",
    3: "Family Relocation",
}
