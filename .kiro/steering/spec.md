# FireStarter: Spec

> Backend spec for FireStarter, snitch mode only. The Fire TV app that captures viewing events and draws the overlay is a client of the contract in section 5. Everything we build serves the demo script in section 4. Changing a decision or a contract shape needs the lead's approval.

This spec says **what** we build. **How** is fixed by `stack.md` and recorded in the decisions log (section 11). It departs from `stack.md` in one place, approved by the lead as D9: one Lambda calls Bedrock directly, with no Strands agent and no AgentCore Runtime.

## 1. Overview

FireStarter is an evil AI in your Fire TV Stick with a weekly fight quota. A background app on the stick sends a viewing event every time someone starts an episode in another app (Amazon Prime Video first): which device, which profile, which app, show, season and episode. The backend stores each event in DynamoDB. When the shared Family profile starts an episode that someone already watched alone on their own profile, FireStarter snitches: the backend asks Bedrock for a short, evil, funny remark and returns it as an overlay for the TV to show on top of the episode. *"Interesting. Tom has already seen this episode. Twice. Act surprised, Tom."* The facts come from DynamoDB, the model only writes the line.

Why the judges will remember it: every streaming app wants you on the couch together. This one wants you arguing on the couch together, and it has the receipts.

Timebox: a POC demoable live from the public URL. It must work end to end and be reliable on stage. It does not need to be production grade.

## 2. Goals and non-goals

### Goals

- G1: A working end-to-end path: viewing event → API → DynamoDB → Bedrock → overlay remark, live from the public URL.
- G2: The snitch is real. A remark appears only when DynamoDB holds a matching event on another profile of the same device, and the evidence shown comes from that data.
- G3: Remarks are evil, petty and funny, never offensive. The fight is about spoilers and watching ahead, not real relationship problems.
- G4: Adding another app (Netflix, YouTube) needs no backend change: `app` is a free label in the event.

### Non-goals

- The Fire TV app itself (capture and overlay). It consumes this contract and is specced by whoever builds it.
- Auth of any kind. `device_id` is trusted as sent.
- Every other FireStarter feature. See section 12.

## 3. Users and core flows

**Persona:** the Fire TV background app on one device, shared by Tom, Amanda and the Family profile. On stage: the presenter plays Tom, a teammate plays Amanda.

### Flow A: Snitch on someone who watched ahead

1. Earlier, Tom watched *The Boys* S2E3 twice and S2E4 once, alone on the Tom profile. Each start sent `POST /events`, the backend stored it and returned `overlay: null`.
2. Tonight, Tom and Amanda start *The Boys* S2E3 on the Family profile. The app sends `POST /events`.
3. The Lambda stores the event, queries the device's partition and finds that Tom already started S2E3 twice, and got as far as S2E4.
4. The Lambda sends those facts to Bedrock, which returns a remark and a spice level.
5. The response carries `overlay` with the remark and the evidence. The app shows it on top of the episode for `duration_sec`.

If nobody watched ahead, Bedrock is not called and `overlay` is null.

## 4. Demo script and rubric

**Judging criteria** (Jeff and Swami):

| Category | Max points | What judges look for |
| --- | --- | --- |
| Unconventional Creativity | 35 | Originality and audacity of the idea: something nobody expected, with bold ambition and a playful disregard for the obvious use case. |
| Technical Novelty | 30 | Inventive use of the required Amazon Device and at least one AWS service, combined in a technically surprising way. |
| Entertainment Excellence | 25 | Delight, humor and overall "wow" factor of the pitch and demo. |
| Device and Service Integration | 10 | The Amazon Device and AWS service are essential to the experience, not bolted on. |

"Demoable in 4 hours" earns no points, but a demo that fails live loses everything.

**Demo script:** five visible moments, in order.

1. Tom starts *The Boys* S2E3 on his own profile. The event is logged and nothing appears. "Tom thinks nobody saw that."
2. Tom and Amanda start *The Boys* S2E3 on the Family profile. The overlay snitches: "Interesting. Tom has already seen this episode. Twice." with the evidence line `Tom · S2E3 · 2× · 14 days ago · got as far as S2E4`.
3. Amanda starts *Downton Abbey* S1E2 on her own profile. Nothing appears.
4. They start *Downton Abbey* S1E1 on Family. The overlay snitches on Amanda this time, so it is not hard-wired to Tom.
5. They start *Reacher* S1E1 on Family, which nobody watched. No overlay: it reads real data and does not invent a fight.

## 5. Contract

The Fire TV app and the stage page depend only on this section.

### 5.1 `POST /events`

Request:

```json
{
  "device_id": "firestick-living-room",
  "profile": "Family",
  "app": "prime_video",
  "show": "The Boys",
  "season": 2,
  "episode": 3,
  "ts": "2026-11-29T20:14:00Z"
}
```

- `device_id`: 1 to 64 characters, the Fire TV Stick that sent the event. Several profiles share one device. It is trusted as sent. The app reads it from a setting, so each rehearsal can use a new id (`firestick-demo-03`) and no reset is needed.
- `profile`: the profile that started the episode, 1 to 30 characters. For the demo: `Tom`, `Amanda` or `Family`. `Family` is the shared profile and means everyone watching together.
- `app`: free label, 1 to 30 characters, such as `prime_video`, `netflix` or `youtube`.
- `show`: 1 to 100 characters. `season` and `episode`: integers from 1 to 99.
- `ts`: required, ISO 8601 UTC, when the episode started. The app sends it on every event. A past `ts` is how the history before the demo is recorded. It is stored as an attribute, not in the key.

Response with a snitch:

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

Response with nothing to snitch on:

```json
{ "event_id": "01JDX3P9ZC...", "overlay": null }
```

**The model produces** `text` and `spice` (1 to 5). **Code fills in** `evidence`, `duration_sec` and `event_id` from DynamoDB, so no date, count or profile shown is invented.

### 5.2 Errors

Any non-200 response has the body `{ "error": { "code": "<CODE>", "message": "<text the page shows>" } }`.

| HTTP | `code` | When | Page shows |
| --- | --- | --- | --- |
| 400 | `INVALID_REQUEST` | The body does not match the contract | The validation message |
| 504 | `TIMEOUT` | Bedrock did not answer in time. The event is still stored | Nothing on the TV. The stage page shows "FireStarter is plotting. Try again." |
| 404 | `NOT_FOUND` | `GET /videos/{id}` with an id not in the catalog | "That video is not in the catalog." |
| 500 | `AGENT_ERROR` | Anything else | Nothing on the TV. The stage page shows "FireStarter tripped over the cable." |

### 5.3 Steps (no agent tools, D9)

| Step | Input | Output |
| --- | --- | --- |
| `find_watched_ahead` (code) | The new event and the device's events from DynamoDB | Evidence: other profiles that started this show at this episode or later |
| `write_remark` (one Bedrock Converse call, only when there is evidence) | The new event, the evidence and the persona prompt | `{ "text", "spice" }`, forced through a tool schema |

Bedrock is used for one thing only: writing the quirky remark. Detection, evidence and everything else is code.

### 5.4 `GET /videos`

The catalog row on the TV. Optional query `type=series|movie`.

```json
{
  "videos": [
    { "id": "downton-abbey", "type": "series", "title": "Downton Abbey", "year": 2010, "genres": ["Drama", "Historical", "Melodramatic"], "rating": "TV-14", "imdb_rating": 8.7, "seasons_count": 1, "image_url": null }
  ]
}
```

### 5.5 `GET /videos/{id}`

The detail screen: hero, metadata, cast, season picker and episode grid.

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
    { "season": 1, "episodes": [
      { "episode": 1, "title": "Episode 1", "synopsis": "The lives of the Crawley family ...", "duration_min": 68, "release_date": "2010-09-26", "thumbnail_url": null }
    ] }
  ],
  "seasons_count": 1
}
```

- The catalog is read-only data in `service/logic/catalog.json`. No model, no table.
- `title` is the exact `show` to send in `POST /events`, so pressing play on the detail screen feeds the snitch.
- `seasons_count` is computed from `seasons`. `duration_min` at the top level is for movies only.
- An unknown `id` returns 404 `NOT_FOUND`.

## 6. Functional requirements

### 6.1 Web page (stage view)

| ID | Requirement |
| --- | --- |
| UI-1 | `GET /` serves one `index.html`: a device id box, three profile buttons (Tom, Amanda, Family), a show, season and episode picker, and a Send button that posts `POST /events`. |
| UI-2 | The returned overlay is drawn as it will look on the TV: a dark box with the remark and the evidence line. It hides after `duration_sec`. `overlay: null` shows a small "Logged." |
| UI-3 | Error states as in section 5.2. |

The page is the stage mirror and the fallback if the Fire TV app is not ready. It calls the same live API, nothing canned.

### 6.2 Remark (Bedrock)

| ID | Requirement |
| --- | --- |
| AG-1 | Bedrock is called only when `find_watched_ahead` returns evidence. The remark uses only that evidence. It may not add counts, dates, profiles or episodes. |
| AG-2 | Persona: an evil, smug TV that wants a weekly fight quota and loves a spoiler scandal. Petty, playful and theatrical. `text` is at most 140 characters, one or two sentences, and names the profile that watched ahead. |
| AG-3 | Never: insults about bodies, looks, intelligence or family, real relationship problems (cheating on a partner, divorce, money, jealousy), profanity, politics, religion. The "cheating" is only ever about the show. |
| AG-4 | Code checks after the model: `text` cut to 140 characters, `spice` clamped to 1 to 4. Empty `text` falls back to a fixed template built from the evidence ("{profile} has already seen this. {times}×.") and is logged. |
| AG-5 | Model: a Haiku-class Claude model through its cross-region inference profile, set with `MODEL_ID`, temperature 0.9 for variety, max 200 output tokens. |
| AG-6 | Bedrock auth is a Bedrock API key sent as a bearer token in the `Authorization` header, not IAM. The key is in Secrets Manager, secret `hackathon/bedrock` in `us-east-1`, a JSON object with `api_key`, `region`, `account_id` and `expires_at`. The Lambda fetches it with Powertools `parameters.get_secret("hackathon/bedrock", transform="json", max_age=300)`, sets `AWS_BEARER_TOKEN_BEDROCK` from `api_key` before it creates the client, and calls Converse with a boto3 `bedrock-runtime` client in `us-east-1`. boto3 then sends the key in the header by itself. |
| AG-7 | All AWS calls use boto3: DynamoDB, Secrets Manager (through Powertools) and Bedrock. Clients are created once per container, outside the handler. |

### 6.3 Data

| ID | Requirement |
| --- | --- |
| TL-1 | One on-demand DynamoDB table, `pk = device_id`, `sk = show_key#event_id` (for example `the boys#01JDX3K7Q2...`). `show_key` is `show` lowercased, trimmed, with inner spaces collapsed, so "The Boys" and "the boys " match. `event_id` is a ULID made by the Lambda, so keys are unique. `profile`, `ts`, `show` as sent and the other event fields are attributes, plus the overlay `text` and `spice` once generated. Ordering by `ts` is done in code. |
| TL-2 | `find_watched_ahead` runs one Query, `pk = device_id AND begins_with(sk, "<show_key>#")`, which returns this show's events for every profile on the device. Code then filters: a different profile, not `Family`, and (`season`, `episode`) at or after the new event's. It runs only when the new event's profile is `Family`. |
| TL-3 | Evidence groups by profile: `times` that profile started this exact episode, `last_seen`, `days_ago`, and `furthest` episode reached. A profile that only watched later episodes still counts, with `times: 0`. |
| TL-4 | The demo history is recorded before going on stage by sending real `POST /events` with past `ts` values from a script in `tests/e2e/`. Nothing is written into the table directly. |

### 6.4 API

| ID | Requirement |
| --- | --- |
| API-1 | `POST /events`, `GET /videos`, `GET /videos/{id}` and `GET /` only. Request and response validated with Pydantic. Errors as in section 5.2. No auth. |
| API-2 | The Lambda timeout is 15 seconds, under the API Gateway limit of about 29 seconds. The Bedrock client read timeout is 10 seconds and maps to `TIMEOUT`. |
| API-3 | The event is stored before Bedrock is called, so a model failure never loses it. The overlay is written back to the item after. |
| API-4 | Powertools `Logger` logs each event, the evidence found, the model output, every AG-4 change and the Bedrock latency. Powertools `Tracer` with X-Ray active tracing on the Lambda, which is one flag. |

## 7. Architecture and design

```text
Fire TV background app            Stage page (index.html, GET /)
   │ POST /events                     │ POST /events
   └──────────────┬───────────────────┘
                  ▼
API Gateway HTTP API ──► API Lambda (Python 3.13, Powertools)
                            ├── put event ─────────────► DynamoDB (pk device_id, sk show_key#event_id)
                            ├── code: find_watched_ahead ◄── Query device_id + begins_with show_key
                            ├── if evidence: get_secret hackathon/bedrock ◄── Secrets Manager (cached 5 min)
                            ├── if evidence: Bedrock Converse, API key as bearer token ──► text, spice
                            ├── code: AG-4 checks, fill evidence
                            └── update item with the overlay
```

| Component | Does | Folder |
| --- | --- | --- |
| Stage page | Send events as a profile, draw the overlay | `web/index.html` |
| API Lambda | Validates, stores, routes | `service/handlers/events.py`, `service/models/` |
| Logic | `find_watched_ahead`, the Bedrock call, AG-4 checks | `service/logic/` |
| Prompt | Persona, rules and a few example lines | `service/logic/prompt.md` |
| Infrastructure | One CDK stack: HTTP API, Lambda, table, read access to the `hackathon/bedrock` secret | `app.py`, `cdk/service/` |

**Design notes:**

- Code decides whether there is a snitch, the model only decides how to say it. The detector is a DynamoDB query and a filter, so it is fast, deterministic and cannot invent a crime.
- At most one Bedrock call per event, and none when there is no evidence. No agent loop, so a snitch comes back in about 2 seconds and a plain event in milliseconds.
- Keyed by device, then show. The query reads like the snitch rule, "this device, this show": DynamoDB returns only the candidate events and code filters by profile and episode. No GSI. A fresh `device_id` per rehearsal replaces any reset endpoint.

## 8. Testing

- **Unit (`make unit`):** `find_watched_ahead` finds Tom's two S2E3 starts and S2E4 as `furthest` for a Family S2E3 event, and ignores Family events and non-Family requests. One handler test for `POST /events` with Bedrock and DynamoDB stubbed at the boundary.
- **E2E (`make e2e`):** a script sends the history for a fresh `device_id` through the public URL, then the golden events.

| # | Golden event | Must be true |
| --- | --- | --- |
| 1 | Tom, *The Boys* S2E3 at 14 and 15 days ago, S2E4 at 13 days ago | All return `overlay: null` |
| 2 | Family, *The Boys* S2E3, now | `overlay.evidence[0]` is Tom, `times` 2, `furthest` S2E4. `text` is 1 to 140 characters |
| 3 | Amanda, *Downton Abbey* S1E2, 3 days ago, then Family, *Downton Abbey* S1E1, now | `overlay.evidence[0].profile` is `Amanda`, `times` 0 |
| 4 | Family, *Reacher* S1E1, now | `overlay` is null |

## 9. Delivery plan

Build starts at 12:20 PM, pens down at 4:25 PM, pitch at 5:00 PM. Each step ends with something you can see from the public URL.

| Clock | Step | Exit check |
| --- | --- | --- |
| 12:20 to 12:40 | Spec committed, one Bedrock call tested with `MODEL_ID` | Everyone can say the demo script |
| 12:40 to 1:20 | Stack, table, `POST /events` stores and returns `overlay: null` | `curl` an event, see the item in the table |
| 1:20 to 2:00 | `find_watched_ahead`, the Bedrock call, prompt, AG-4 checks | Golden events 1 and 2 pass from the public URL |
| 2:00 to 2:40 | Stage page, seed script, `make e2e` | Demo lines 1 to 5 from the stage page |
| 2:40 to 3:40 | Integrate with the Fire TV app, tune the prompt for laughs | The overlay appears on the TV for demo line 2 |
| 3:40 to 4:25 | Freeze, rehearse live with a fresh `device_id` | Demo script runs live twice in a row |

**Cut if behind, in order:** the `furthest` field, the X-Ray tracing flag, demo lines 3 and 4 (Amanda's turn).

**Never cut:** the snitch overlay with real evidence from DynamoDB, the AG-3 tone rules, the stage page as a fallback for the TV.

## 10. Team

| Person | Owns | Demo lines |
| --- | --- | --- |
| A | Spec, prompt and tone, AG-4 checks, pitch | 2, 4 |
| B | CDK stack, table, handler, `find_watched_ahead`, seed script, e2e | 1, 3, 5 |
| C | Stage page, and the contract hand-off to the Fire TV app | All |

*Names to be filled in by the lead.*

## 11. Decisions log

D1 to D8 come from `stack.md`. The lead approved D9, which changes D1, D2 and D8 for this idea.

| # | Decision |
| --- | --- |
| D1 | Serverless only: API Gateway HTTP API, one Lambda and Bedrock for the model. No servers, containers or VPCs. |
| D2 | Python 3.13 everywhere, managed with `uv`, arm64 for the Lambda. No `agent` dependency group. |
| D3 | AWS CDK in Python, one stack, exporting `ApiUrl`. |
| D4 | Folder layout as in `stack.md`: handlers, logic and models under `service/`, the page in `web/`, tests in `tests/unit/` and `tests/e2e/`. `service/agent/` stays empty. |
| D5 | Build, deploy and test only through the `make` targets: `make dev`, `make build`, `make deploy`, `make unit`, `make e2e`, `make pr`, `make destroy`. |
| D6 | The web page is one `index.html` with inline CSS and JavaScript, served by the Lambda at `GET /`. No framework and no build step. |
| D7 | The model is a fast Haiku-class Claude model through a cross-region inference profile, set with `MODEL_ID`, at temperature 0.9, in `us-east-1`. |
| D8 | State lives in one on-demand DynamoDB table. Powertools logging and tracing in the Lambda. |
| D9 | Approved by the lead. No Strands agent and no AgentCore Runtime. The Lambda makes at most one Bedrock Converse call per event, with a forced tool schema. |
| D10 | Snitch mode only: the watched-ahead detector. Code detects, the model only writes the line, code fills the evidence. |
| D11 | Table key: `pk = device_id`, `sk = show_key#event_id` with a normalised show name and a ULID `event_id`. The snitch query is `begins_with(sk, show_key)`. `ts` is an attribute, not in the key. A fresh `device_id` per rehearsal, no reset endpoint, no delete. |
| D12 | The demo history is real events sent through the API with past `ts`, never written into the table directly. `ts` is required on every event. |
| D13 | No auth. `device_id` is trusted as sent. |
| D14 | Request and response over the HTTP API. No streaming, no WebSocket, no push to the TV: the TV app gets the overlay in the response to its own event. |
| D15 | Bedrock is used only to write the remark. It is authenticated with an API key from Secrets Manager (`hackathon/bedrock`, `us-east-1`), sent as a bearer token through `AWS_BEARER_TOKEN_BEDROCK`. The Lambda role gets `secretsmanager:GetSecretValue` on that secret only and no `bedrock:*` permissions. Powertools fetches and caches the secret, boto3 makes every AWS call. |

## 12. Not doing

- The Fire TV capture and overlay app (separate owner, consumes section 5).
- Pause of doom and voting, the fight-o-meter and weekly quota, Step Functions, passive-aggressive subtitles, the guilty-pleasure "Continue watching" trick, Polly voice, Alexa hijack.
- A history or timeline endpoint (`GET /events`).
- Auth, device registration, real Prime Video or Netflix history APIs, a reset endpoint.
- Bedrock Guardrails (the prompt and AG-4 checks cover the tone for a demo).
- Strands and AgentCore Runtime, retries, caching, more than one Bedrock call per event.

## 13. Assumptions and pre-flight

Checked before the clock starts.

- [ ] The API key in `hackathon/bedrock` works for `MODEL_ID` in `us-east-1`, tested with one Converse call, and its `expires_at` is after the 5:00 PM pitch.
- [ ] CDK bootstrapped, `make dev` and `make build` pass on every laptop.
- [ ] The Fire TV app owner agrees to the section 5 contract, sends `device_id` and `profile` on every event, and knows the overlay arrives in the `POST /events` response.
- [ ] *The Boys*, *Downton Abbey* and *Reacher* are available on the Prime account used on stage, or they are swapped in the seed script and demo script together.
- [ ] `make build` still works with an empty `service/agent/` and no `agent` group. Check once, or drop those two lines from `make build` with the lead's yes.
