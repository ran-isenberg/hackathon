# FireStarter API

How to call the deployed backend. The contract itself lives in `.kiro/steering/spec.md`, section 5. If this file and the spec disagree, the spec wins.

Base URL (stack `FireStarter`, `us-east-1`):

```text
https://cs0ya6k6f1.execute-api.us-east-1.amazonaws.com
```

`make url` prints it from `.build/outputs.json` after a deploy. Redeploying the same stack keeps the URL. Only `make destroy` changes it.

No auth, no API key, JSON in and out.

| Method | Path | Does |
| --- | --- | --- |
| `GET` | `/videos` | Catalog row: one card per series |
| `GET` | `/videos/{id}` | Detail screen: hero, metadata, cast, seasons and episodes |
| `POST` | `/events` | Logs a viewing event and returns the snitch overlay, if any |
| `GET` | `/` | Stage page (`web/index.html`) |

## `GET /videos`

Optional query `type=series` or `type=movie`. Anything else returns 400.

```bash
curl -s "$API/videos"
curl -s "$API/videos?type=series"
```

```json
{
  "videos": [
    {
      "id": "downton-abbey",
      "type": "series",
      "title": "Downton Abbey",
      "year": 2010,
      "genres": ["Drama", "Historical", "Melodramatic"],
      "rating": "TV-14",
      "imdb_rating": 8.7,
      "seasons_count": 1,
      "image_url": null
    }
  ]
}
```

Use `id` to open the detail screen. Show `title`, `year`, `genres`, `rating` and `imdb_rating` on the card.

## `GET /videos/{id}`

```bash
curl -s "$API/videos/downton-abbey"
```

```json
{
  "id": "downton-abbey",
  "type": "series",
  "title": "Downton Abbey",
  "year": 2010,
  "genres": ["Drama", "Historical", "Melodramatic"],
  "rating": "TV-14",
  "imdb_rating": 8.7,
  "image_url": null,
  "tagline": "15x Emmy-winner starring Hugh Bonneville, dry wit included",
  "synopsis": "After a tragedy at sea claims the life of the presumed heir, ...",
  "cast": ["Hugh Bonneville", "Michelle Dockery", "Maggie Smith"],
  "subtitles": true,
  "included_with_prime": true,
  "duration_min": null,
  "seasons": [
    {
      "season": 1,
      "episodes": [
        {
          "episode": 1,
          "title": "Episode 1",
          "synopsis": "The lives of the Crawley family and Downton Abbey's servants are changed for ever ...",
          "duration_min": 68,
          "release_date": "2010-09-26",
          "thumbnail_url": null
        }
      ]
    }
  ],
  "seasons_count": 1
}
```

Where each field goes on a Prime-style detail screen:

| Screen element | Field |
| --- | --- |
| Big title | `title` |
| Green line above the synopsis | `tagline` (can be null) |
| Synopsis | `synopsis` |
| `Drama • Historical • Melodramatic  IMDb 8.7/10  2010  1 season` | `genres`, `imdb_rating`, `year`, `seasons_count` |
| `Cast:` | `cast` |
| `TV-14` badge and subtitles icon | `rating`, `subtitles` |
| `Included with Prime` | `included_with_prime` |
| Season picker | `seasons[].season` |
| Episode card | `episode`, `title`, `synopsis`, `duration_min`, `release_date`, `thumbnail_url` |
| `Play S1 E1` | first item of `seasons[0].episodes` |

`seasons_count` counts the seasons in the catalog, not every season the show has. `duration_min` at the top level is for movies and is null for series.

An unknown id returns 404:

```json
{ "error": { "code": "NOT_FOUND", "message": "That video is not in the catalog." } }
```

### Catalog ids

| id | Title | Season loaded |
| --- | --- | --- |
| `the-boys` | The Boys | S2 |
| `downton-abbey` | Downton Abbey | S1 |
| `reacher` | Reacher | S1 |
| `fallout` | Fallout | S1 |
| `invincible` | Invincible | S1 |
| `the-marvelous-mrs-maisel` | The Marvelous Mrs. Maisel | S1 |
| `good-omens` | Good Omens | S1 |
| `jack-ryan` | Tom Clancy's Jack Ryan | S1 |
| `the-rings-of-power` | The Lord of the Rings: The Rings of Power | S1 |
| `gen-v` | Gen V | S1 |

`the-boys`, `downton-abbey` and `reacher` are the shows in the demo script.

## `POST /events`

The TV app sends one event each time someone starts an episode. Full rules are in spec section 5.1.

```bash
curl -s -X POST "$API/events" -H 'Content-Type: application/json' -d '{
  "device_id": "firestick-demo-01",
  "profile": "Family",
  "app": "prime_video",
  "show": "The Boys",
  "season": 2,
  "episode": 3,
  "ts": "2026-11-29T20:14:00Z"
}'
```

`overlay` is null when nobody on the device watched ahead. Otherwise it holds the remark to draw on top of the episode for `duration_sec`:

```json
{
  "event_id": "01JDX3K7Q2...",
  "overlay": {
    "text": "Interesting. Tom has already seen this episode. Twice. Act surprised, Tom.",
    "spice": 3,
    "duration_sec": 8,
    "evidence": [
      { "profile": "Tom", "app": "prime_video", "season": 2, "episode": 3, "times": 2, "last_seen": "2026-11-15T23:02:00Z", "days_ago": 14, "furthest": { "season": 2, "episode": 4 } }
    ]
  }
}
```

### From the detail screen to the snitch

When someone presses Play on an episode, send `POST /events` with:

| Event field | Value |
| --- | --- |
| `show` | `title` of the video |
| `season` | `seasons[].season` of the episode |
| `episode` | `episodes[].episode` |
| `profile` | the profile signed in on the TV (`Tom`, `Amanda` or `Family`) |
| `app` | `prime_video` |
| `ts` | now, ISO 8601 UTC |

The backend matches shows by `title`, ignoring case and extra spaces. Send `title` exactly as the catalog returns it and the snitch finds the history.

## From the TV app (JavaScript)

Works in React Native on Vega OS. In a browser it works only from the stage page at `GET /`, because the API sends no CORS headers.

```js
const API = 'https://cs0ya6k6f1.execute-api.us-east-1.amazonaws.com';

async function call(path, options) {
  const res = await fetch(`${API}${path}`, options);
  const body = await res.json();
  if (!res.ok) throw new Error(body.error?.message ?? `HTTP ${res.status}`);
  return body;
}

const { videos } = await call('/videos');
const show = await call(`/videos/${videos[0].id}`);

const { overlay } = await call('/events', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    device_id: 'firestick-demo-01',
    profile: 'Family',
    app: 'prime_video',
    show: show.title,
    season: show.seasons[0].season,
    episode: show.seasons[0].episodes[0].episode,
    ts: new Date().toISOString(),
  }),
});
if (overlay) showOverlay(overlay.text, overlay.duration_sec);
```

## Errors

Every non-200 response has the same body: `{ "error": { "code", "message" } }`. Show `message` to the user.

| HTTP | `code` | When |
| --- | --- | --- |
| 400 | `INVALID_REQUEST` | The body or query does not match the contract |
| 404 | `NOT_FOUND` | `GET /videos/{id}` with an id not in the catalog |
| 504 | `TIMEOUT` | Bedrock did not answer in time. The event is still stored |
| 500 | `AGENT_ERROR` | Anything else |

## Adding a series

1. Add an entry to `service/logic/catalog.json`, using an existing series as a template. `id` is lowercase with hyphens.
2. `make unit`. The catalog loads through the Pydantic models, so a missing field or a bad date fails the test.
3. `make deploy`. The URL stays the same.

Images: `image_url` and `thumbnail_url` are null for now. Put a public image URL in them and the API returns it as is.

Durations, IMDb ratings and maturity ratings in the catalog were typed in by hand. Check them against Prime Video before they show on stage.
