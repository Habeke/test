import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Form, Request
from fastapi.responses import PlainTextResponse

from conversation import handle_incoming
from scheduler import start_scheduler, shutdown_scheduler
from whatsapp import send_message


@asynccontextmanager
async def lifespan(app: FastAPI):
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s %(levelname)s %(name)s: %(message)s",
    )
    start_scheduler()
    yield
    shutdown_scheduler()


app = FastAPI(lifespan=lifespan)


@app.post("/webhook")
async def webhook(
    request: Request,
    From: str = Form(...),
    Body: str = Form(...),
) -> PlainTextResponse:
    """Receive an inbound WhatsApp message from Twilio.

    Twilio POSTs application/x-www-form-urlencoded with at minimum:
      From = 'whatsapp:+447700900123'
      Body = the user's message text
    """
    phone = From.removeprefix("whatsapp:")
    reply = handle_incoming(phone, Body)

    if reply:
        send_message(to=From, body=reply)

    return PlainTextResponse("", status_code=200)
