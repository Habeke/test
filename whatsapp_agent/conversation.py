import logging
from datetime import datetime, timezone

import config

log = logging.getLogger(__name__)

STATE_GREETED = "GREETED"
STATE_FORM_SENT = "FORM_SENT"
STATE_AWAITING_AVAILABILITY = "AWAITING_AVAILABILITY"
STATE_COMPLETED = "COMPLETED"

# {"+77001234567": {"state": str, "domain": int, "form_sent_at": datetime}}
conversations: dict[str, dict] = {}

WELCOME_MSG = (
    "Сәлеметсіздер! Студенттік рекрутинг қызметімізге қош келдіңіздер.\n"
    "Здравствуйте! Добро пожаловать в наш сервис по студенческому рекрутингу.\n\n"
    "Өзіңізге сәйкес бағытты таңдаңыз / Пожалуйста, выберите направление:\n"
    "1. Университет студенттері / Студенты университетов\n"
    "2. Тіл мектептері / Языковые школы\n"
    "3. Отбасымен көшу / Переезд семьи\n\n"
    "1, 2 немесе 3 деп жауап беріңіз / Ответьте цифрой 1, 2 или 3."
)

INVALID_CHOICE_MSG = (
    "Түсінбедім, қайталап көріңіз / Я не понял, пожалуйста, повторите.\n\n"
    "1, 2 немесе 3 деп жауап беріңіз / Ответьте цифрой 1, 2 или 3:\n"
    "1. Университет студенттері / Студенты университетов\n"
    "2. Тіл мектептері / Языковые школы\n"
    "3. Отбасымен көшу / Переезд семьи"
)

FORM_SENT_MSG = (
    "Өте жақсы! Кеңесімізге дайындалу үшін мына қысқа сауалнаманы толтырыңыз:\n"
    "Отлично! Пожалуйста, заполните эту короткую форму для подготовки к консультации:\n"
    "{form_url}\n\n"
    "Сауалнаманы толтырғаннан кейін, сізбен байланысамыз.\n"
    "После заполнения формы мы свяжемся с вами для согласования времени."
)

AVAILABILITY_PROMPT = (
    "Сауалнаманы толтырғаныңыз үшін рахмет!\n"
    "Спасибо за заполнение формы!\n\n"
    "Кеңес алу үшін сізге қашан ыңғайлы?\n"
    "Когда вам удобно провести консультацию?\n\n"
    "Мысалы / Например: «Дүйсенбі таңертең / В понедельник утром», «Жұма кешке / В пятницу вечером»."
)

CONFIRMATION_MSG = (
    "Керемет! Сіздің уақытыңызды белгіледік: «{availability}»\n"
    "Отлично! Мы записали ваше удобное время: «{availability}»\n\n"
    "Жақын арада командамыздың мүшесі сізбен хабарласады. Рахмет!\n"
    "В ближайшее время с вами свяжется наш специалист для подтверждения встречи. Спасибо!"
)

FORM_PENDING_MSG = (
    "Сіздің сауалнамаңызды әлі күтудеміз. Толтырып болғаннан кейін хабарласамыз!\n"
    "Мы всё ещё ждём вашу форму. Заполните её, и мы скоро свяжемся с вами!"
)

COMPLETED_MSG = (
    "Сіздің деректеріңізді алдық, командамыз жақын арада хабарласады.\n"
    "Мы уже получили ваши данные, наш специалист скоро с вами свяжется.\n\n"
    "Қосымша сұрақтар болса, осында жазыңыз.\n"
    "Если у вас есть срочные вопросы, напишите нам здесь."
)


def get_state(phone: str) -> dict | None:
    return conversations.get(phone)


def set_state(phone: str, state: str, **extras) -> None:
    if phone not in conversations:
        conversations[phone] = {}
    conversations[phone]["state"] = state
    conversations[phone].update(extras)


def get_all_in_state(state: str) -> list[tuple[str, dict]]:
    return [(p, r) for p, r in conversations.items() if r.get("state") == state]


def handle_incoming(phone: str, body: str) -> str:
    record = get_state(phone)

    if record is None:
        return _handle_new(phone)

    state = record["state"]

    if state == STATE_GREETED:
        return _handle_greeted(phone, body.strip())

    if state == STATE_FORM_SENT:
        return FORM_PENDING_MSG

    if state == STATE_AWAITING_AVAILABILITY:
        return _handle_availability(phone, body.strip(), record)

    if state == STATE_COMPLETED:
        return COMPLETED_MSG

    log.warning("Unknown state %r for %s, resetting", state, phone)
    return _handle_new(phone)


def _handle_new(phone: str) -> str:
    set_state(phone, STATE_GREETED)
    return WELCOME_MSG


def _handle_greeted(phone: str, body: str) -> str:
    if body not in ("1", "2", "3"):
        return INVALID_CHOICE_MSG

    domain = int(body)
    form_url = config.FORM_URLS[domain]
    set_state(phone, STATE_FORM_SENT, domain=domain, form_sent_at=datetime.now(timezone.utc))
    return FORM_SENT_MSG.format(form_url=form_url)


def _handle_availability(phone: str, availability: str, record: dict) -> str:
    from sheets import log_availability

    domain = record.get("domain", 0)
    log_availability(phone, domain, availability)
    set_state(phone, STATE_COMPLETED)
    return CONFIRMATION_MSG.format(availability=availability)
