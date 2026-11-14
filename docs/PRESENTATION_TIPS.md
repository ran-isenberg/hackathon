# Presenting to the judges

In 2025 each team had 60 seconds on stage. The pitch decided the result more than the build did, and the teams that lost said so. Plan the pitch at kickoff, not at the end.

Lines marked "My advice" are recommendations, not reports from contestants.

## What happened in 2025

- Each team gave a 60-second pitch of its idea and app to Swami Sivasubramanian and Jeff Barr, on stage, in front of a crowd. The judges conferred for a few minutes and announced the winner.
- The team lead presented, at least on Team Pink.
- AWS said before the event that teams needed a working, deployed app: "there's no faking a working endpoint on a live stream".
- I found no published judge feedback or interviews with the judges.

## What the winners did

- Pitched with straight faces, as a serious enterprise product. The contrast between the tone and the content was the joke.
- Opened with a mock problem statement: "Kiro makes development too simple. Developers are shipping features in HOURS instead of MONTHS! This is unacceptable!"
- Named the product in one line: "Introducing ORIK: The MCP server that undoes everything Kiro does."
- Showed one demo anyone could follow: Hello World in, 3,000 lines out.
- Brought a satirical product website and a prepared presentation, built during the 5 hours.

## What the other teams said went wrong

| Team | Project | What they reported |
| --- | --- | --- |
| Purple, Allen Helton | Chicken Vision: egg photos, breed and hatch scores, generated chick pictures and songs | Fitting it into one minute was harder than building it. "We could give highlights, but not really show how the projects shine." |
| Pink, Vijaya Nirmala Gopal | A virtual Seattle Gum Wall with ordering, celebrities and listings, on as many AWS services as possible | Believed the use case should have won. The pitch had to cover many features and services in 60 seconds. |

My advice, from comparing the three: the winner had one idea that fits in a sentence and one input-to-output moment. The others had pipelines with several stages, which need explaining. Pick an idea whose punchline survives a 60-second pitch, and reject ideas at kickoff that do not.

## The 60-second structure

My advice. About 140 words in total.

| Seconds | Say | Show |
| --- | --- | --- |
| 0 to 10 | The problem in one sentence, deadpan | Title slide: name and tagline |
| 10 to 20 | The name and what it does in one line | Same slide |
| 20 to 45 | One live moment: the click, then narrate what appears | The demo, already loaded, one click away |
| 45 to 55 | The twist or the biggest number | The result on screen |
| 55 to 60 | The name again and one closing line | Closing slide |

## Rules for the pitch

- Use the rubric's own words. If a criterion is "Entertainment Excellence", say something that is plainly that, so judges can tick it.
- One presenter speaks. One other person drives the demo. Nobody else talks.
- No architecture slide and no list of AWS services. Mention the stack in five words if the rubric rewards it.
- Do not explain the joke. If it needs explaining, change the demo.
- Claim only what the demo shows.
- End on time. A pitch cut off mid-sentence loses its ending, which is the part judges remember.
- Speak to the judges by name if you can. In 2025 they were senior AWS people who know the products you are using.

## Demo safety

- The demo starts one click from the punchline. No typing, no login, no scrolling.
- Warm up the agent with a call two minutes before going on. The first call to a new session is slow.
- Keep the `?demo=1` offline tab open next to the live one.
- Record a backup video at feature freeze. If the live demo stalls for 5 seconds, say one prepared line and play it.
- Zoom the browser so the result is readable from the back row. Test on a 1280 by 720 window.
- Turn off notifications. Close every other tab.

## Rehearsal

- Three timed run-throughs before the buffer. Stop only when two in a row finish under the limit.
- Rehearse the handover between speaker and demo driver, and the fallback line.
- Rehearse once with the backup video instead of the live demo.
- Ask a teammate from another lane what they remember ten seconds after. If it is not the punchline, cut until it is.

## Sources

- [KiroForge to ORIK: Won $100K Building Useless Developer Tool](https://builder.aws.com/content/301qStCaTZpI0PEGk7YwyTnl8q7/kiroforge-to-orik-won-dollar100k-building-useless-developer-tool), Harpreet Siddhu
- [Road to re:Invent Hackathon: How Not to Build a Serverless App](https://www.readysetcloud.io/blog/allen.helton/road-to-reinvent/), Allen Helton
- [All things Kiro & Road to reinvent Hackathon Experience 2025](https://dev.to/aws-builders/all-things-kiro-road-to-reinvent-hackathon-experience-2025-21da), Vijaya Nirmala Gopal
- [The Road to re:Invent Hackathon: What It Is and How to Watch](https://builder.aws.com/content/3515K374s531rNhcd2gu3HIV5BX/the-road-to-reinvent-hackathon-what-it-is-and-how-to-watch), Brooke Jamieson
- [Serverless Advocate newsletter #84](https://serverlessadvocate.substack.com/p/84-is-your-brain-melting), Bhuvaneswari Subramani
