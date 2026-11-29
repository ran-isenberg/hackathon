"""find_watched_ahead (spec 5.3, TL-1 to TL-3): code decides whether there is a snitch."""

import os
import re
import secrets
import time
from datetime import datetime

import boto3
from aws_lambda_powertools import Logger, Tracer
from boto3.dynamodb.conditions import Key

from service.models.events import Episode, EventIn, Evidence

logger = Logger()
tracer = Tracer()

FAMILY = 'family'
_table = None


def table():
    global _table
    if _table is None:
        _table = boto3.resource('dynamodb').Table(os.environ['TABLE_NAME'])
    return _table


def show_key(show: str) -> str:
    return re.sub(r'\s+', ' ', show.strip().lower())


_ULID_ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'


def new_ulid() -> str:
    """26-char Crockford base32 ULID: 48-bit ms timestamp + 80 random bits."""
    value = (int(time.time() * 1000) << 80) | secrets.randbits(80)
    return ''.join(_ULID_ALPHABET[(value >> (5 * i)) & 31] for i in range(25, -1, -1))


def iso(ts: datetime) -> str:
    return ts.strftime('%Y-%m-%dT%H:%M:%SZ')


@tracer.capture_method
def store_event(event: EventIn, event_id: str) -> None:
    table().put_item(
        Item={
            'device_id': event.device_id,
            'sk': f'{show_key(event.show)}#{event_id}',
            'event_id': event_id,
            'profile': event.profile,
            'app': event.app,
            'show': event.show,
            'season': event.season,
            'episode': event.episode,
            'ts': iso(event.ts),
        }
    )


@tracer.capture_method
def save_overlay(event: EventIn, event_id: str, text: str, spice: int) -> None:
    table().update_item(
        Key={'device_id': event.device_id, 'sk': f'{show_key(event.show)}#{event_id}'},
        UpdateExpression='SET overlay_text = :t, overlay_spice = :s',
        ExpressionAttributeValues={':t': text, ':s': spice},
    )


@tracer.capture_method
def query_show(device_id: str, show: str) -> list[dict]:
    """One Query: this device, this show, every profile (TL-2)."""
    items, kwargs = [], {'KeyConditionExpression': Key('device_id').eq(device_id) & Key('sk').begins_with(f'{show_key(show)}#')}
    while True:
        page = table().query(**kwargs)
        items.extend(page['Items'])
        if 'LastEvaluatedKey' not in page:
            return items
        kwargs['ExclusiveStartKey'] = page['LastEvaluatedKey']


def find_watched_ahead(event: EventIn, items: list[dict]) -> list[Evidence]:
    """Other non-Family profiles that started this show at this episode or later, grouped by profile (TL-2, TL-3)."""
    if event.profile.casefold() != FAMILY:
        return []
    target = (event.season, event.episode)
    by_profile: dict[str, list[dict]] = {}
    for item in items:
        profile = item['profile']
        if profile.casefold() in (FAMILY, event.profile.casefold()):
            continue
        if (int(item['season']), int(item['episode'])) < target:
            continue
        by_profile.setdefault(profile, []).append(item)

    evidence = []
    for profile, rows in by_profile.items():
        exact = [r for r in rows if (int(r['season']), int(r['episode'])) == target]
        latest = max(exact or rows, key=lambda r: r['ts'])
        furthest = max(rows, key=lambda r: (int(r['season']), int(r['episode'])))
        last_seen = datetime.fromisoformat(latest['ts'])
        evidence.append(
            Evidence(
                profile=profile,
                app=latest['app'],
                season=event.season,
                episode=event.episode,
                times=len(exact),
                last_seen=latest['ts'],
                days_ago=max(0, (event.ts - last_seen).days),
                furthest=Episode(season=int(furthest['season']), episode=int(furthest['episode'])),
            )
        )
    evidence.sort(key=lambda e: (e.times, e.furthest.season, e.furthest.episode), reverse=True)
    return evidence
