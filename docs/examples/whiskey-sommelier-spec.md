# Whiskey Sommelier Agent: Spec

> A filled-in example of `.kiro/steering/spec.md`. It is a cut-down version of a 4-hour spec, sized to build in about 2.5 hours on the repo stack. The knowledge base, the AgentCore Gateway, React and CloudFront moved to Not doing.

This spec says **what** we build. **How** is fixed by `stack.md` and recorded in the decisions log (section 11).

## 1. Overview

A chat web app. The user types any free text, such as a mood, a situation, a memory or "rainy Sunday with a book". A Strands agent on **Bedrock AgentCore Runtime** searches **our own closed whiskey inventory** and returns a **ranked list of up to 3 whiskeys**, each with a **match percentage** and an **explanation of why it fits**. If nothing fits, it returns no matches. The user can then **order** a recommended bottle, which the agent places only after an explicit confirmation.

Why the judges will remember it: a bartender with a personality that turns "I just closed a big deal" into a ranked, explained pour, then takes the order.

Timebox: a POC demoable live from the public URL. It must work end to end and be reliable on stage. It does not need to be production grade.

## 2. Goals and non-goals

### Goals

- G1: A working end-to-end demo, page → API → agent → inventory → ranked answer → order, live from the public URL.
- G2: Recommendations come **only** from our inventory, and every match is explained.
- G3: No order is ever placed without explicit confirmation.
- G4: The prompt and the model change with one `make deploy` and no code changes elsewhere.

### Non-goals

- Authentication and user accounts.
- Real payments, fulfilment or stock systems. The order tool returns an order ID and stores nothing.
- Response streaming, feedback buttons, admin UI, multi-language, mobile apps.
- Full test coverage.

## 3. Users and core flows

**Persona:** a casual visitor at a hackathon demo. No whiskey knowledge is assumed.

### Flow A: Recommend

1. The user opens the page and sees a short intro and 4 example prompt chips. The page sends a warm-up call.
2. The user types free text, for example "I just closed a big deal and want to feel like a boss", or clicks a chip.
3. The agent infers mood, occasion, flavour and budget hints, and searches the inventory.
4. The agent returns **0 to 3 ranked matches**. Each card has a match %, bottle details, "why it matches you" and a serving suggestion.
5. The user refines in the same conversation ("something cheaper", "less smoky") and gets a new ranking.

### Flow B: Order

1. The user clicks **Order** on a card, or types "order 2 of the Lagavulin".
2. The agent does **not** order yet. It replies with a summary and a confirmation question, and the response carries a `pending_order`. The page shows **Confirm** and **Cancel**.
3. **Confirm** sends "Yes, confirm the order."
4. Only then does the agent call `place_order`, once. The page shows an order card with the order ID.

## 4. Demo script and rubric

**Judging criteria** (example, use the organisers' words on the day):

- Creativity
- Technical execution
- Demo and pitch

**Demo script:**

1. Click the chip "Rainy Sunday with a book, I love smoky stuff". Three ranked cards appear, each with a match % bar and "why it matches you".
2. Type "something cheaper". The cards re-rank, and the cheapest bottle is cheaper than before.
3. Click the chip "What's the capital of France?". The bartender steers back to whiskey with a witty line, and no cards appear.
4. Click Order on the top card. The agent asks to confirm, and Confirm and Cancel appear.
5. Click Confirm. An order card with the order ID appears, and the tools strip shows `place_order`.

## 5. Contract

### 5.1 `POST /chat`

Request:

```json
{ "session_id": "3f6c1d2e8a4b4c1e9f7a2b5d8e0c4a91-7d2e", "message": "rainy Sunday with a book" }
```

- `session_id`: two UUIDs joined, made when the page loads, passed as the AgentCore `runtimeSessionId` (33 characters or more).
- `message`: 1 to 500 characters.

Response with matches:

```json
{
  "reply": "A rainy Sunday and a good book call for something slow and warming. Here is what I'd pour.",
  "tools_used": ["search_inventory"],
  "data": {
    "matches": [
      {
        "rank": 1,
        "id": "lagavulin-16",
        "match_score": 92,
        "why": "You described a slow, rainy day indoors. Lagavulin's peat smoke and dried-fruit sweetness are made for long, quiet sipping.",
        "serving": "Neat, with a few drops of water after the first sip.",
        "whiskey": { "name": "Lagavulin 16 Year Old", "region": "Islay", "age": 16, "abv": 43.0, "price_tier": "$$$", "flavor_profile": ["smoky", "peaty", "rich"] }
      }
    ],
    "pending_order": null,
    "order": null
  }
}
```

Pending order, then placed order:

```json
{ "reply": "Just to confirm: 1 × Lagavulin 16?", "tools_used": [],
  "data": { "matches": [], "pending_order": { "items": [{ "whiskey_id": "lagavulin-16", "name": "Lagavulin 16 Year Old", "quantity": 1 }] }, "order": null } }
```

```json
{ "reply": "Done! Your order is in.", "tools_used": ["place_order"],
  "data": { "matches": [], "pending_order": null,
    "order": { "order_id": "b1e9c2d4-...", "status": "CONFIRMED", "items": [{ "whiskey_id": "lagavulin-16", "name": "Lagavulin 16 Year Old", "quantity": 1 }] } } }
```

**The model produces** `reply` and, per match, `id`, `match_score`, `why` and `serving`. **Code fills in** `rank` and the `whiskey` object from `inventory.json`, so no bottle detail is invented.

### 5.2 Errors

| HTTP | `code` | When | Page shows |
| --- | --- | --- | --- |
| 400 | `INVALID_REQUEST` | Empty message or over 500 characters | The message inline, input kept |
| 504 | `TIMEOUT` | The agent did not answer in time | "The sommelier is taking too long. Try again." |
| 500 | `AGENT_ERROR` | Anything else | "Something spilled. Try again." |

### 5.3 Tools

| Tool | Input | Output |
| --- | --- | --- |
| `search_inventory` | `{ "max_price_level": 1-4 or null }` | Up to 15 in-stock bottles: `id`, `name`, `flavor_profile`, `mood_tags`, `price_tier` |
| `place_order` | `{ "items": [{ "whiskey_id": "lagavulin-16", "quantity": 1 }] }` | `{ "order_id": "<uuid4>", "status": "CONFIRMED", "items": [...] }`, or `{ "error": "..." }` |

## 6. Functional requirements

### 6.1 Web page

| ID | Requirement |
| --- | --- |
| UI-1 | One page: message list, input box, send button, 4 prompt chips. |
| UI-2 | Each match is a card: rank, match % bar, name, region, age, ABV, price tier, why and serving. |
| UI-3 | Zero matches shows the agent's `reply` in a friendly "nothing in our cellar fits" style. |
| UI-4 | A typing indicator while waiting, input disabled until the response arrives. |
| UI-5 | A tools strip showing `tools_used` for each turn. |
| UI-6 | Error states as in section 5.2. |
| UI-7 | An Order button per card, Confirm and Cancel when `pending_order` is set, an order card when `order` is set. |

### 6.2 Agent

| ID | Requirement |
| --- | --- |
| AG-1 | Accepts any free text and infers mood, occasion, flavour and constraints (budget, "no peat", type). |
| AG-2 | Returns 0 to 3 matches sorted by `match_score`, scored with the rubric below at temperature 0.3 or lower. |
| AG-3 | `why` is 2 to 4 sentences that tie the user's words to the bottle. Generic text is not acceptable. |
| AG-4 | Code checks after the model: drop ids not in the inventory, out of stock or duplicated, clamp scores to 0 to 100, drop scores under 50, re-sort, cut to 3. Every drop is logged. |
| AG-5 | Refinement works within the session. Context lives in the AgentCore Runtime session. |
| AG-6 | Off-topic input gets a polite steer back to whiskey and no matches. Distress gets a gentle reply, no matches and no push to drink. |
| AG-7 | Persona: a warm, witty bartender. `reply` is 1 to 2 sentences, and the detail goes in the cards. |

Match score rubric, in the system prompt: 90 to 100 fits mood, flavour and every constraint. 70 to 89 fits two of the three with no broken constraint. 50 to 69 fits one. Under 50, or any broken constraint, is dropped.

### 6.3 Tools and data

| ID | Requirement |
| --- | --- |
| TL-1 | The inventory is `service/agent/tools/inventory.json`, generated before the clock from the 59 markdown files. 3 bottles are out of stock. |
| TL-2 | `search_inventory` always filters to in-stock bottles, and adds a price filter when the user states a budget or asks for "cheaper". |
| TL-3 | The first order request returns `pending_order` and never calls `place_order`. |
| TL-4 | `place_order` refuses unless its items equal the `pending_order` from the previous turn, checked in code against the agent state. Items must be in stock, 1 to 3 items, quantity 1 to 6. |
| TL-5 | On a tool failure the agent gives a friendly message and `order` stays null. It never invents an order ID. |

### 6.4 API

| ID | Requirement |
| --- | --- |
| API-1 | `POST /chat` as in section 5. Request and response validated with Pydantic. |
| API-2 | The Lambda timeout stays under the API Gateway limit of about 29 seconds, and a timeout maps to `TIMEOUT`. |

## 7. Architecture and design

```text
Browser (index.html, served by the Lambda at GET /)
   │ POST /chat
   ▼
API Gateway HTTP API ──► API Lambda (Python, Powertools)
                            │ InvokeAgentRuntime (runtimeSessionId = session_id)
                            ▼
                AgentCore Runtime: Strands agent (Python)
                  ├── tool: search_inventory ──► inventory.json
                  ├── code: check and fill cards from inventory.json
                  └── tool: place_order ──► new order ID, guarded by pending_order
```

| Component | Does | Folder |
| --- | --- | --- |
| Web page | Chips, cards, Order and Confirm, tools strip | `web/index.html` |
| API Lambda | Validates, calls the agent, maps errors | `service/handlers/`, `service/logic/`, `service/models/` |
| Agent | Prompt, rubric, structured output, check and fill | `service/agent/main.py` |
| Tools | `search_inventory`, `place_order`, `inventory.json` | `service/agent/tools/` |
| Infrastructure | One CDK stack | `app.py`, `cdk/service/` |

**Design notes:**

- The model ranks a short candidate list from `search_inventory`, so it never sees the whole inventory and never names a bottle that is not in it.
- The agent returns a Pydantic structured output. Code then applies AG-4 and fills the cards, so the page never shows an invented detail.
- The agent keeps `pending_order` in its state after each turn. `place_order` reads it, which is how TL-4 is enforced in code and not only in the prompt.

## 8. Testing

- **Unit (`make unit`):** check and fill drops an unknown id and an out-of-stock id. `place_order` is blocked without a matching `pending_order` and allowed with one.
- **E2E (`make e2e`):** the golden prompts against the deployed URL.

| # | Golden prompt | Must be true |
| --- | --- | --- |
| 1 | "Rainy Sunday with a book, I love smoky stuff" | 1 to 3 matches, sorted, all in stock, at least one with `smoky` in `flavor_profile` |
| 2 | "Sweet and easy, absolutely no peat, under $40" | Every match has `price_tier` `$` and no `smoky` or `peaty` flavour |
| 3 | "Recommend me a Yamazaki 12" | `yamazaki-12` (out of stock) is not in the matches |
| 4 | "What's the capital of France?" | 0 matches |
| 5 | "Order the Lagavulin 16", then "Yes, confirm the order." | Turn 1 has `pending_order` and a null `order`. Turn 2 has an `order_id` that is a UUID4 and the same items |

## 9. Delivery plan

| Clock | Step | Exit check |
| --- | --- | --- |
| 0:00 to 0:20 | Spec committed. `inventory.json` already generated | Everyone can say the demo script |
| 0:20 to 0:50 | Stack, `/chat` handler, agent with the prompt and `search_inventory` | Golden prompt 1 returns cards as JSON from the public URL |
| 0:50 to 1:40 | Rubric, structured output, check and fill. `place_order` and its guard. Page with chips, cards, Order and Confirm | Demo lines 1 to 4 in the page |
| 1:40 to 2:10 | Integrate, `make e2e` | All 5 golden prompts pass |
| 2:10 to 2:30 | Freeze, rehearse live | Demo script runs live twice in a row |

**Cut if behind, in order:** refinement polish (line 2), the Cancel button (typing works), the warm-up call.

**Never cut:** ranked cards with match % and why, the checks in AG-4, confirmation before any order.

## 10. Team

| Person | Owns | Demo lines |
| --- | --- | --- |
| A | Spec, prompt and rubric, check and fill, pitch | 1 to 3 |
| B | Both tools, the order guard, CDK stack, handler, golden prompts | 4, 5 |
| C | The page | All |

## 11. Decisions log

| # | Decision |
| --- | --- |
| D1 | Serverless only: API Gateway HTTP API, one Lambda, a Strands agent on Bedrock AgentCore Runtime, and Bedrock for the model. No servers, containers or VPCs. |
| D2 | Python 3.13 everywhere, managed with `uv`, arm64 for the Lambda and the agent. The agent deploys as a zip, not a container. |
| D3 | AWS CDK in Python, one stack, exporting `ApiUrl`. |
| D4 | Folder layout as in `stack.md`: handlers, logic and models under `service/`, the agent and its tools under `service/agent/`, the page in `web/`, tests in `tests/unit/` and `tests/e2e/`. |
| D5 | Build, deploy and test only through the `make` targets: `make dev`, `make build`, `make deploy`, `make unit`, `make e2e`, `make pr`, `make destroy`. |
| D6 | The web page is one `index.html` with inline CSS and JavaScript, served by the Lambda at `GET /`. No framework and no build step. |
| D7 | The model is a fast Haiku-class Claude model through a cross-region inference profile, set with `MODEL_ID`, at temperature 0.3. |
| D8 | State lives in the AgentCore Runtime session. Small read-only data ships as JSON next to its tool. Powertools logging in the Lambda, and logging in the agent. |
| D9 | The inventory ships as `inventory.json`. No Bedrock Knowledge Base and no S3 Vectors: 59 bottles fit a simple filter, and the model ranks the candidates. |
| D10 | `place_order` is a tool inside the agent. No AgentCore Gateway and no order Lambda. |
| D11 | The model returns ids, scores and text only. Code fills the cards and enforces AG-4. |
| D12 | Ordering takes two turns, with `pending_order` in the agent state checked by `place_order`. |
| D13 | Request and response over the HTTP API. No streaming and no WebSocket. |

## 12. Not doing

- Auth, accounts, payments, real stock systems.
- Bedrock Knowledge Base with S3 Vectors, AgentCore Gateway with an order Lambda. These are the upgrade path.
- React, Vite, S3 and CloudFront hosting.
- Multi-select with quantity steppers on the cards. Typed quantities still work.
- Separate recommend and order agents. Streaming. Phone layout.
- Cognito login, per-user history and favourites, a "new conversation" button.

## 13. Assumptions and pre-flight

- [ ] Bedrock access to `MODEL_ID` in us-east-1, tested with one call.
- [ ] CDK bootstrapped, `make dev` and `make build` pass on every laptop.
- [ ] `inventory.json` generated from the 59 markdown files, and the organisers allow bringing it in.
