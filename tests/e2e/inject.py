"""Send a watch history from a JSON file through the real API, like the e2e tests (TL-4).

    make inject                                  # tests/e2e/history/demo.json
    make inject FILE=my.json DEVICE=firestick-demo-03

File: {"device_id": "...", "events": [{"profile", "show", "season", "episode", "app"?, "days_ago"? | "ts"?}]}
`days_ago` keeps the history relative to now. `ts` (ISO 8601 UTC) pins it. Neither means now.
DEVICE overrides the file's device_id.
"""

import json
import sys
from pathlib import Path

from tests.e2e.client import api_url, send


def main(path: str, device: str | None) -> None:
    history = json.loads(Path(path).read_text())
    device = device or history['device_id']
    for e in history['events']:
        r = send(
            device, e['profile'], e['show'], e['season'], e['episode'], days_ago=e.get('days_ago', 0), app=e.get('app', 'prime_video'), ts=e.get('ts')
        )
        when = e.get('ts') or f'{e.get("days_ago", 0)}d ago'
        overlay = r.json().get('overlay') if r.ok else None
        print(
            f'{e["profile"]:7} {e["show"]} S{e["season"]}E{e["episode"]} {when} -> {r.status_code}' + (f'  🔥 {overlay["text"]}' if overlay else '')
        )
        if not r.ok:
            print(f'        {r.text}')
    print(f'\nInjected {len(history["events"])} events for {device}. Stage page: {api_url()}/')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
