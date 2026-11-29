from datetime import UTC, datetime, timedelta
from decimal import Decimal

from service.logic.snitch import find_watched_ahead, new_ulid, show_key
from service.models.events import EventIn

NOW = datetime(2026, 11, 29, 20, 14, tzinfo=UTC)


def item(profile, season, episode, days_ago, show='The Boys'):
    ts = (NOW - timedelta(days=days_ago)).strftime('%Y-%m-%dT%H:%M:%SZ')
    return {'profile': profile, 'app': 'prime_video', 'show': show, 'season': Decimal(season), 'episode': Decimal(episode), 'ts': ts}


def event(profile):
    return EventIn(device_id='d', profile=profile, app='prime_video', show='The Boys', season=2, episode=3, ts=NOW)


ITEMS = [
    item('Tom', 2, 3, 15),
    item('Tom', 2, 3, 14),
    item('Tom', 2, 4, 13),
    item('Tom', 2, 2, 20),
    item('Family', 2, 5, 1),
    item('Amanda', 2, 1, 2),
    item('Family', 2, 3, 0),
]


def test_find_watched_ahead():
    evidence = find_watched_ahead(event('Family'), ITEMS)
    assert len(evidence) == 1
    tom = evidence[0]
    assert (tom.profile, tom.times, tom.days_ago) == ('Tom', 2, 14)
    assert (tom.furthest.season, tom.furthest.episode) == (2, 4)
    assert find_watched_ahead(event('Tom'), ITEMS) == []


def test_show_key_and_ulid():
    assert show_key('  The   Boys ') == 'the boys'
    a, b = new_ulid(), new_ulid()
    assert len(a) == 26 and a != b
