"""API Lambda: GET / serves the stage page, POST /events stores the event and maybe snitches (spec 5, 6.4)."""

import json
from pathlib import Path

from aws_lambda_powertools import Logger, Tracer
from aws_lambda_powertools.event_handler import APIGatewayHttpResolver, Response, content_types
from aws_lambda_powertools.logging import correlation_paths
from botocore.exceptions import ConnectTimeoutError, ReadTimeoutError
from pydantic import ValidationError

from service.handlers.videos import router as videos_router
from service.logic.remark import write_remark
from service.logic.snitch import find_watched_ahead, new_ulid, query_show, save_overlay, store_event
from service.models.events import EventIn, EventOut, Overlay

logger = Logger()
tracer = Tracer()
app = APIGatewayHttpResolver()
app.include_router(videos_router)

INDEX = Path(__file__).parent.parent / 'web' / 'index.html'  # `make build` copies web/ into service/web/
DURATION_SEC = 8


def error(status: int, code: str, message: str) -> Response:
    return Response(status_code=status, content_type=content_types.APPLICATION_JSON, body=json.dumps({'error': {'code': code, 'message': message}}))


@app.get('/')
def index():
    return Response(status_code=200, content_type='text/html; charset=utf-8', body=INDEX.read_text())


@app.post('/events')
def post_event():
    try:
        event = EventIn.model_validate(app.current_event.json_body)
    except (ValidationError, ValueError, TypeError) as exc:
        message = (
            '; '.join(f'{".".join(map(str, e["loc"]))}: {e["msg"]}' for e in exc.errors())
            if isinstance(exc, ValidationError)
            else 'Body is not valid JSON'
        )
        return error(400, 'INVALID_REQUEST', message)

    event_id = new_ulid()
    logger.append_keys(device_id=event.device_id, event_id=event_id)
    logger.info('event', extra={'event': event.model_dump(mode='json')})
    store_event(event, event_id)  # API-3: stored before Bedrock is called

    evidence = find_watched_ahead(event, query_show(event.device_id, event.show)) if event.profile.casefold() == 'family' else []
    logger.info('evidence', extra={'evidence': [e.model_dump() for e in evidence]})
    if not evidence:
        return EventOut(event_id=event_id, overlay=None).model_dump()

    try:
        text, spice = write_remark(event, evidence)
    except (ReadTimeoutError, ConnectTimeoutError):
        logger.exception('bedrock timeout')
        return error(504, 'TIMEOUT', 'FireStarter is plotting. Try again.')

    save_overlay(event, event_id, text, spice)
    overlay = Overlay(text=text, spice=spice, duration_sec=DURATION_SEC, evidence=evidence)
    return EventOut(event_id=event_id, overlay=overlay).model_dump()


@app.exception_handler(Exception)
def unexpected(exc: Exception):
    logger.exception('unexpected error')
    return error(500, 'AGENT_ERROR', 'FireStarter tripped over the cable.')


@logger.inject_lambda_context(correlation_id_path=correlation_paths.API_GATEWAY_HTTP)
@tracer.capture_lambda_handler
def lambda_handler(event, context):
    return app.resolve(event, context)
