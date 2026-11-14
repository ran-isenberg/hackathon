# What the 2025 winners did

The Navy Blue team won the first Road to re:Invent hackathon and $100K with ORIK, "the evil twin of Kiro". This page is what two of its five members published, followed by what to copy.

Lines marked "My reading" are inferences, not things the team said.

## The facts

- Format: 10 teams of 5, about 5 hours of build time, Kiro required, at least one AWS service, a 60-second pitch on stage to Swami Sivasubramanian and Jeff Barr.
- The challenge and rubric were revealed at the start: build the most useless app for a problem that does not exist.
- Rubric: Magnificent Impracticality 40, Pointless Problem Solving 35, Entertainment Excellence 25.
- The team had spent weeks building KiroForge, a real code-quality platform for Kiro, and expected to extend it.
- They pivoted in the 5 hours: a satirical website, a modified MCP server and a presentation.

## What they built

ORIK is KIRO spelled backwards: an MCP server ("Maximum Confusion Protocol") that undoes everything Kiro does. Features included a vulnerability injector, a cost maximiser, an "S3-everything" architecture and an evil laugh.

The demo was one line: write Hello World with ORIK. It produced 3,000 lines of enterprise architecture.

## What they said made the difference

| Insight | In their words | Who |
| --- | --- | --- |
| A real foundation made the pivot possible | "We won because we had KiroForge." "Good architecture enables pivots." | Harpreet Siddhu |
| Spec quality beat prompt quality | "The quality of our specs, not the quality of our prompts, determined the quality of the product." Built "entirely spec-first". | Bhuvaneswari Subramani |
| Funny and real at the same time | "Technically sophisticated: real AWS infrastructure, real MCP server. Genuinely funny. Well-executed: everything actually worked." | Harpreet Siddhu |
| Deadpan delivery | "We walked into the presentation room with straight faces. We pitched ORIK as if it were a serious enterprise product." | Harpreet Siddhu |
| Satire with a point | "Over-engineering is a real problem. By taking it to the extreme, we highlighted how ridiculous some enterprise patterns can be." | Harpreet Siddhu |
| Communication over raw skill | A team that communicates well "can easily outpace one with advanced coders who lack effective communication". Said before the event. | Harpreet Siddhu |
| Managed services for speed | "Leverage managed AWS services like Lambda, DynamoDB, and API Gateway to move fast and stay serverless." Said before the event. | Harpreet Siddhu |

Their pitch opening, as published:

> "Kiro makes development too simple. Developers are shipping features in HOURS instead of MONTHS! This is unacceptable! Enterprises need COMPLEXITY, BUREAUCRACY, and ENDLESS MEETINGS to justify their existence. Introducing ORIK: The MCP server that undoes everything Kiro does."

## What to copy

1. **Arrive with a foundation, then bend it to the rubric.** They did not start from zero and did not cling to their plan. This repo is our foundation.
2. **Invert something the room already knows.** My reading: the judges and the audience were Kiro and AWS people, and the joke was about their own product. An in-joke about the host needs no explanation in a 60-second pitch.
3. **One input everyone knows, one absurd output.** Hello World in, 3,000 lines out. The whole idea lands in five seconds.
4. **Name it so the name is the pitch.** ORIK, Maximum Confusion Protocol. The name carried half the joke.
5. **Write the spec before the prompt.** Their own stated lesson. Our `kickoff` skill and `spec.md` exist for this.
6. **Make it really work.** Their summary of why judges liked it ends with "everything actually worked".
7. **Hit the heaviest criterion hardest.** My reading: every ORIK feature was an example of impracticality, the 40-point criterion.

## What is not known

- No judge feedback or scoring breakdown has been published that I could find.
- Bhuvaneswari Subramani's full account, "From Bus Ride to $100K Victory: The Orik Story", could not be opened from here. Read it before the day.
- Whether pre-built code is allowed this year. Ask the organisers.

## Sources

- [KiroForge to ORIK: Won $100K Building Useless Developer Tool](https://builder.aws.com/content/301qStCaTZpI0PEGk7YwyTnl8q7/kiroforge-to-orik-won-dollar100k-building-useless-developer-tool), Harpreet Siddhu
- [Serverless Advocate newsletter #84](https://serverlessadvocate.substack.com/p/84-is-your-brain-melting), Ask the Expert with Bhuvaneswari Subramani
- [From Bus Ride to $100K Victory: The Orik Story](https://medium.com/@bhuvaneswari.subramani/road-to-re-invent-2025-from-bus-ride-to-100k-victory-the-orik-story-6c90f6575203), Bhuvaneswari Subramani, not read
- [How to Win Before You Write Any Code: The 4 T's of Hackathon Prep](https://builder.aws.com/content/34Csyog3PatZ53qAxoks0OHmD3q/how-to-win-before-you-write-any-code-the-4-ts-of-hackathon-prep), pre-event quotes
