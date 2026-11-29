import json
from types import SimpleNamespace

from service.handlers import events as handler
from service.models.events import Episode, Evidence

CONTEXT = SimpleNamespace(
    function_name='api', memory_limit_in_mb=512, invoked_function_arn='arn:aws:lambda:us-east-1:0:function:api', aws_request_id='req-1'
)
BODY = {'device_id': 'd1', 'profile': 'Family', 'app': 'prime_video', 'show': 'The Boys', 'season': 2, 'episode': 3, 'ts': '2026-11-29T20:14:00Z'}
TOM = Evidence(
    profile='Tom',
    app='prime_video',
    season=2,
    episode=3,
    times=2,
    last_seen='2026-11-15T20:14:00Z',
    days_ago=14,
    furthest=Episode(season=2, episode=4),
)


def http_event(body):
    return {
        'version': '2.0',
        'routeKey': '$default',
        'rawPath': '/events',
        'rawQueryString': '',
        'headers': {'content-type': 'application/json'},
        'requestContext': {'http': {'method': 'POST', 'path': '/events', 'sourceIp': '1.1.1.1'}, 'requestId': 'r1', 'stage': '$default'},
        'body': json.dumps(body),
        'isBase64Encoded': False,
    }


def test_post_event_snitches(monkeypatch):
    calls = []
    monkeypatch.setattr(handler, 'store_event', lambda e, i: calls.append('store'))
    monkeypatch.setattr(handler, 'query_show', lambda d, s: [])
    monkeypatch.setattr(handler, 'find_watched_ahead', lambda e, items: [TOM])
    monkeypatch.setattr(handler, 'write_remark', lambda e, ev: ('Act surprised, Tom.', 3))
    monkeypatch.setattr(handler, 'save_overlay', lambda e, i, t, s: calls.append('save'))

    response = handler.lambda_handler(http_event(BODY), CONTEXT)
    body = json.loads(response['body'])

    assert response['statusCode'] == 200
    assert calls == ['store', 'save']
    assert body['overlay']['text'] == 'Act surprised, Tom.'
    assert body['overlay']['evidence'][0]['times'] == 2

    bad = handler.lambda_handler(http_event({**BODY, 'season': 0}), CONTEXT)
    assert bad['statusCode'] == 400
    assert json.loads(bad['body'])['error']['code'] == 'INVALID_REQUEST'
