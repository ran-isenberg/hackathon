"""Golden events of spec section 8, in order, against the deployed URL with a fresh device_id."""

import uuid

from tests.e2e.client import api_url, requests, send

DEVICE = f'firestick-e2e-{uuid.uuid4().hex[:8]}'


def overlay(response):
    assert response.status_code == 200, response.text
    return response.json()['overlay']


def test_0_stage_page():
    assert 'FireStarter' in requests.get(f'{api_url()}/', timeout=10).text


def test_1_tom_history_is_quiet():
    assert overlay(send(DEVICE, 'Tom', 'The Boys', 2, 3, days_ago=15)) is None
    assert overlay(send(DEVICE, 'Tom', 'The Boys', 2, 3, days_ago=14)) is None
    assert overlay(send(DEVICE, 'Tom', 'The Boys', 2, 4, days_ago=13)) is None


def test_2_family_snitches_on_tom():
    o = overlay(send(DEVICE, 'Family', 'The Boys', 2, 3))
    tom = o['evidence'][0]
    assert (tom['profile'], tom['times'], tom['days_ago']) == ('Tom', 2, 14)
    assert tom['furthest'] == {'season': 2, 'episode': 4}
    assert 1 <= len(o['text']) <= 140
    print(f'\n  remark: {o["text"]} (spice {o["spice"]})')


def test_3_family_snitches_on_amanda():
    assert overlay(send(DEVICE, 'Amanda', 'Downton Abbey', 1, 2, days_ago=3)) is None
    o = overlay(send(DEVICE, 'Family', 'Downton Abbey', 1, 1))
    assert (o['evidence'][0]['profile'], o['evidence'][0]['times']) == ('Amanda', 0)
    print(f'\n  remark: {o["text"]} (spice {o["spice"]})')


def test_4_reacher_nobody_watched():
    assert overlay(send(DEVICE, 'Family', 'Reacher', 1, 1)) is None


def test_5_invalid_request():
    r = requests.post(f'{api_url()}/events', json={'device_id': DEVICE}, timeout=10)
    assert r.status_code == 400 and r.json()['error']['code'] == 'INVALID_REQUEST'
