from twilio.rest import Client
import config


def send_message(to: str, body: str) -> str:
    """Send a WhatsApp message via Twilio.

    Args:
        to:   Recipient in Twilio format, e.g. 'whatsapp:+447700900123'.
        body: Plain-text message body.

    Returns:
        The Twilio message SID.
    """
    client = Client(config.TWILIO_ACCOUNT_SID, config.TWILIO_AUTH_TOKEN)
    message = client.messages.create(
        from_=config.TWILIO_WHATSAPP_FROM,
        to=to,
        body=body,
    )
    return message.sid
