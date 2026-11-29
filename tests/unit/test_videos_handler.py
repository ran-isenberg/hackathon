import json
from types import SimpleNamespace

from service.handlers import events as handler

CONTEXT = SimpleNamespace(
    function_name='api', memory_limit_in_mb=512, invoked_function_arn='arn:aws:lambda:us-east-1:0:function:api', aws_request_id='req-1'
)


def http_get(path: str, query: str = ''):
    return {
        'version': '2.0',
        'routeKey': '$default',
        'rawPath': path,
        'rawQueryString': query,
        'queryStringParameters': dict(p.split('=') for p in query.split('&')) if query else None,
        'headers': {},
        'requestContext': {'http': {'method': 'GET', 'path': path, 'sourceIp': '1.1.1.1'}, 'requestId': 'r1', 'stage': '$default'},
        'isBase64Encoded': False,
    }


def test_list_and_detail():
    listing = handler.lambda_handler(http_get('/videos', 'type=series'), CONTEXT)
    videos = json.loads(listing['body'])['videos']
    assert listing['statusCode'] == 200
    assert {v['title'] for v in videos} >= {'The Boys', 'Downton Abbey', 'Reacher'}

    detail = handler.lambda_handler(http_get('/videos/downton-abbey'), CONTEXT)
    body = json.loads(detail['body'])
    assert detail['statusCode'] == 200
    assert body['seasons_count'] == 1
    assert body['seasons'][0]['episodes'][0]['duration_min'] == 68

    missing = handler.lambda_handler(http_get('/videos/nope'), CONTEXT)
    assert missing['statusCode'] == 404
    assert json.loads(missing['body'])['error']['code'] == 'NOT_FOUND'
