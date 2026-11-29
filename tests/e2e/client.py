"""Shared helpers for e2e and the history scripts: the stack outputs and POST /events."""

import json
from datetime import UTC, datetime, timedelta
from pathlib import Path

import requests

OUTPUTS = Path(__file__).resolve().parents[2] / '.build' / 'outputs.json'


def output(name: str) -> str:
    outputs = json.loads(OUTPUTS.read_text())
    return next(iter(outputs.values()))[name]


def api_url() -> str:
    return output('ApiUrl').rstrip('/')


def send(
    device_id: str, profile: str, show: str, season: int, episode: int, days_ago: float = 0, app: str = 'prime_video', ts: str | None = None
) -> requests.Response:
    ts = ts or (datetime.now(UTC) - timedelta(days=days_ago)).strftime('%Y-%m-%dT%H:%M:%SZ')
    body = {'device_id': device_id, 'profile': profile, 'app': app, 'show': show, 'season': season, 'episode': episode, 'ts': ts}
    return requests.post(f'{api_url()}/events', json=body, timeout=30)
