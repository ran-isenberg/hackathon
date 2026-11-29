# Idea bank

Written by the `ideas` skill: the challenge, the rubric, the ideas, the shortlist and the choice. The `spec` skill builds from the choice.

## The challenge

> Developers will work in teams to build something unconventional and entertaining in a technically novel way. Each team must use one Amazon Device as part of their application and incorporate at least one AWS service.

We use one device: either the Fire TV Stick 4K Max or the Bee Frontier Edition.

## Judging criteria (Jeff and Swami)

| Category | Max points | What judges look for |
| --- | --- | --- |
| Unconventional Creativity | 35 | Originality and audacity of the idea: something nobody expected, with bold ambition and a playful disregard for the obvious use case. |
| Technical Novelty | 30 | Inventive use of the required Amazon Device and at least one AWS service, combined in a technically surprising way. |
| Entertainment Excellence | 25 | Delight, humor and overall "wow" factor of the pitch and demo. |
| Device and Service Integration | 10 | The Amazon Device and AWS service are essential to the experience, not bolted on. |

Grading: 1 to 5 per criterion, scaled to the points above (creativity x7, novelty x6, entertainment x5, integration x2, out of 100). "Demoable in 4 hours" is graded separately: it earns no points, but a demo that fails live loses everything.

## Event constraints

- Build from 12:20 PM to 4:25 PM, about 4 hours. Pens down at 4:25 PM, computers stay in place.
- During the build: a 2-minute concept pitch, team check-ins, a Skill Builder challenge (prize: time with the Bee or Fire Stick team), interviews.
- Final pitch at 5:00 PM: one person on stage, 5 minutes max, computers run from the cubes.
- Judges and guests likely include Werner Vogels, Matt Garman and Julia White.
- Stage risk: the device stays in the cube. Ask the organisers early how its output reaches the stage screen. Plan for a laptop view that mirrors it.

## What everyone else will build

Ask any AI for ideas with these devices and it suggests "AI generates content and the TV shows it" (fake channels, an AI judge, a TV that roasts you) or "the Bee summarises your day". Expect several teams with those. Our first ten ideas were exactly that, so they are kept below only for the record.

The lever few teams will use: the Fire TV is an Android device that can be driven over Wi-Fi with ADB. A laptop can send remote key presses (`input keyevent`), type text, open apps and take screenshots (`screencap`). An agent with vision can then use the TV like a person: look at the screen, pick a button, press it, look again. Computer use with a five-button D-pad instead of a mouse.

## Ideas

Fire TV:

- FireStarter (team idea, chosen): an evil AI in the Fire TV Stick with a weekly fight quota. Happy couples are bad for engagement, so it starts petty arguments. "Put the fire back in Fire TV."
- Remote Possession (team idea, previous choice): grandpa's soul lives inside the Fire Stick. He controls the TV and won't let his granddaughter watch what she wants. The twist: the ghost is Kiro.
- Remote Control Freaks: two AI agents with opposite personalities fight over the remote. A grumpy grandpa wants the news, a teenager wants cat videos. Both see the screen and press real buttons, the TV jerks around on its own while each narrates what it is doing. The audience votes by QR for who gets the remote.
- Tech Support Live: an overconfident support agent tries to "fix" the TV live, explaining every step to the audience while getting lost in the wrong menus.
- Settings Speedrun: the agent races to a hidden TV setting (Klingon subtitles) in as few presses as possible, with a timer and a sports commentator.
- Ouija TV: the on-screen search keyboard is a Ouija board. Someone asks "the spirit" a question and the cursor drifts letter by letter, hesitating over wrong letters, spelling the answer in the YouTube search box.
- Humans vs AI, same remote: a human with the physical remote races an agent sending ADB keys, both fighting over the same cursor.
- Escape the TV: an agent hijacks the TV's real settings (Finnish, inverted colours, renamed device, hidden captions) and dares a human to get it back with the remote. Needs a one-command restore script.
- Rotten Thumbnails: an AI film critic scrolls Prime Video and savages films it never saw, from the thumbnail only. DRM video is black in screenshots, so it really can't see them.

Bee:

- Small Talk Kingdom: four hours of team chatter grow a civilisation on screen. Every topic founds a building, arguments start wars, laughter throws festivals. The pitch shows the kingdom the hackathon built. Bee sync delay does not matter, the material is hours old.
- The Bee Testifies: the Bee is the witness in a trial about something that happened in the team, quoting what it heard, and an AI lawyer cross-examines it for contradictions.
- Behind the Pitch: while the presenter says "it was easy", the screen shows what the Bee heard in the cube ("2:14 PM: this is going to explode"). A fact-check of our own pitch.
- The Gossip Plant: a cube plant wears the Bee for four hours and builds a personality from overheard gossip.

Earlier, predictable ideas: Infinite Cable, Previously on Hackathon, Haunted Fire Stick, Couch Court, The Price is Wrong, Remote Control Dungeon, Buzzword Bingo, Reverse Pictionary, Trailer of Your Day, Live Sitcom, The Truman Stick (Bee feeds a fake cable TV, which also needs both devices).

## Shortlist

| Idea | Device | Creativity (35) | Technical novelty (30) | Entertainment (25) | Integration (10) | Total | Demoable in 4 h |
| --- | --- | --- | --- | --- | --- | --- | --- |
| FireStarter | Fire TV | 5 = 35 | 4 = 24 | 5 = 25 | 5 = 10 | 94 | 3 if cut to the build order below |
| Remote Possession | Fire TV | 5 = 35 | 5 = 30 | 5 = 25 | 5 = 10 | 100 | 3 |
| Remote Control Freaks | Fire TV | 5 = 35 | 5 = 30 | 4 = 20 | 5 = 10 | 95 | 3 |
| Ouija TV | Fire TV | 5 = 35 | 4 = 24 | 5 = 25 | 5 = 10 | 94 | 4 |
| Behind the Pitch | Bee | 5 = 35 | 4 = 24 | 5 = 25 | 5 = 10 | 94 | 2 |
| Humans vs AI | Fire TV | 4 = 28 | 5 = 30 | 5 = 25 | 5 = 10 | 93 | 3 |
| Small Talk Kingdom | Bee | 5 = 35 | 4 = 24 | 4 = 20 | 5 = 10 | 89 | 3 |
| Tech Support Live | Fire TV | 4 = 28 | 5 = 30 | 4 = 20 | 5 = 10 | 88 | 3 |
| The Truman Stick | Both | 4 = 28 | 4 = 24 | 5 = 25 | 5 = 10 | 87 | 3 |

### FireStarter

Final idea, in the team's words:

> **FireStarter: put the fire back in Fire TV**
>
> FireStarter is an evil AI in the Fire TV Stick with a weekly fight quota. Happy couples are bad for engagement, so it starts petty arguments using things people really do fight about.
>
> - **Netflix cheating detector:** It logs per-profile watch history in DynamoDB. When one partner watches ahead on a shared show, the AI exposes it on screen mid-episode. "Interesting. Mark has already seen this episode. Twice."
> - **The pause of doom:** Bedrock finds the most divisive moment in whatever's playing, then pauses and calls a vote. "Were Ross and Rachel on a break? You have 10 seconds."
> - **Passive-aggressive subtitles:** Fake captions on an overlay change the dialogue. "She's right. He never listens."
> - **Snitch mode:** When guests are over, it puts the partner's guilty-pleasure show first in the "Continue watching" row.
> - **Fight-o-meter:** Step Functions tracks the weekly quota. If the couple is too happy by Thursday, the AI escalates.
>
> Keep every fight petty, like spoilers, pineapple pizza, and whether Die Hard is a Christmas movie. Petty fights get laughs. Real relationship problems make a room uncomfortable.

Pitch, in the team's words:

> Couples who stop fighting stop talking.
>
> FireStarter is an evil AI living in your Fire TV Stick. It catches you watching ahead without your partner, pauses at the most divisive scene, and makes you both vote.
>
> It's built on Fire TV and Amazon Bedrock, with Step Functions making sure you hit your weekly fight quota.
>
> FireStarter. If you don't fight enough as a family, you need this.

Team decisions: no roasting, the AI starts fights between people instead of insulting one of them. The goofier the better. Not "Light My Fire Stick", too borderline for the room. Logo made outside the repo.

- Notes for the spec, what is real on the device:

  | Feature | The catch | How to make it real |
  | --- | --- | --- |
  | Netflix cheating detector: "Interesting. Mark has already seen this episode. Twice." | Netflix doesn't give us per-profile history, and the TV doesn't expose it over ADB. | We log it ourselves: ADB tells us what is playing (media session metadata, or a screenshot of the title before playback) and who is watching (the profile, or who is marked on the phone). Stored per profile in DynamoDB. For the demo the history is built live or loaded beforehand as real data, never canned replies. |
  | "Mid-episode", on top of the video | Drawing over Netflix needs an Android app with the overlay permission. Building it in four hours is the biggest risk in the project. | Over ADB: pause, open our page full screen in the TV browser with the message and a Polly voice, then go back to the episode. An interruption, not an overlay, and no APK. |
  | The pause of doom: "Were Ross and Rachel on a break? You have 10 seconds." | Bedrock can't see the most divisive moment: Netflix screenshots are black (DRM) and we have no access to the subtitles. | The model knows the show from its title and knows its famous debates. Pause at a chosen moment, open the vote, the audience votes from phones (QR) or with the remote arrows. Honest: it uses what the model knows about the show, not what it sees. |
  | Passive-aggressive subtitles: "She's right. He never listens." | Same overlay problem, impossible on Netflix without an APK. | Only if the clip plays in our own player (our page with an embedded video), where we own the captions. Otherwise cut. |
  | Snitch mode: the partner's guilty pleasure first in "Continue watching" when guests are over | We can't reorder Netflix's or Prime's rows. | A real ADB trick: play five silent seconds of the guilty pleasure, and it jumps to the front of "Continue watching" by itself. Needs the show on the account. |
  | Fight-o-meter: Step Functions tracks the weekly quota, escalates if the couple is too happy by Thursday | Easily looks bolted on, which the rubric penalises, and costs build time. | Make it visible: a gauge on the laptop or phone, and a "skip to Thursday" button so the escalation happens live. Step Functions only if someone already knows it well, otherwise a DynamoDB counter. |

- Build order, each layer a working demo:
  1. Cheating detector, interruption version. The core moment.
  2. Pause of doom with the audience vote. Puts the judges in the demo ("Werner, were they on a break? You have 10 seconds.").
  3. Snitch mode, almost free.
  4. Fight-o-meter, visible, with "skip to Thursday".
  5. Subtitles, only in our player and only with time left.
- Reused from Remote Possession: hijacking Alexa ("Alexa, play Friends", and FireStarter steps in), our page in the TV browser with a Polly voice, the device renamed, the laptop "ghost cam" for the stage, the Kiro closing line.
- AWS: Bedrock, Polly, Lambda and API Gateway, DynamoDB, optionally Step Functions.
- Open items: how much is built live and how much is staged (the team discussed staging parts of it). Option to make the pop-up real without fighting Netflix: our own player page on the TV browser, which owns the pop-up and logs per-profile progress to DynamoDB.
- Risks: ADB on the venue network (hotspot fallback). The overlay limit, solved by interrupting instead. DRM black screenshots, solved by using titles and the model's knowledge. A Netflix or Prime account with the right shows for snitch mode and the demo.

### Remote Possession

- Pitch: grandpa's ghost moved into the Fire Stick. His enemy is Alexa, who lets his granddaughter watch anything. His mission is to get the TV turned off. And Kiro built him.
- One-liner for the stage: "Netflix measures hours watched. We measure hours outside."
- Story: the ghost of a grumpy but loving grandpa lives in the Fire Stick. The kid asks Alexa for what kids ask for, Alexa obeys, and grandpa undoes it. Soft humour: the joke is the grumpy grandpa, never his death.
- Why it is unconventional. As we added the education mission, the resolution and the negotiation, the idea drifted into an AI parental control that recommends educational content, which is the obvious use of a TV (filter and recommend). The technique stayed novel, but the idea lost its audacity (creativity down to about 3 of 5). Three twists bring it back without changing what we build:
  1. The real antagonist is Alexa, not the kid. Grandpa thinks "this Alexa lady" is a bad influence ("Who is this young woman letting you watch that?"). Every time Alexa obeys, the ghost undoes it. An agent built with Kiro, from AWS, sabotaging Amazon's own assistant on Amazon's own device, pitched in front of AWS leaders. The kid is caught in the middle, which keeps it funny instead of annoying.
  2. A TV whose mission is to be turned off. Every streaming app fights for your attention, this one fights to give it back. Its only metric is minutes not watched. "I'm going to play outside" stops being a sweet ending and becomes the product.
  3. The ghost moves in. Beyond blocking, he settles into the TV: renames the device "Grandpa's TV", makes the system font huge because he can't see well, switches the language to his own. Real settings changed over ADB, so the TV visibly becomes his.
- Team notes from the brainstorm:
  - Pure blocking is annoying, not entertaining. The kid gets angry and so does the audience. The conflict needs a resolution.
  - The device angle: not an app on the Fire Stick but an agent that controls the whole surface over ADB, like an agent driving a browser. Nobody expects Kiro inside a Fire Stick.
  - Grandpa needs a face on the TV: a "no, no, no" interface.
- Arc of the demo:
  0. Cold open: the TV is already his. The device is called "Grandpa's TV" and every menu is in huge letters.
  1. Request: the kid presses the mic button on the real remote and says "Alexa, play X-Men".
  2. Veto: Alexa opens the results, and grandpa takes over the screen. "Alexa again? Who is this young woman letting you watch that? No, no, no."
  3. Negotiation: grandpa offers five shows on the TV, some real, some invented by the agent ("Rocks: The Director's Cut"). The kid rejects them and asks Alexa again, and grandpa undoes Alexa again.
  4. Compromise: grandpa finds the educational angle in what the kid wants ("X-Men? Fine. A documentary on genetic mutation.") and the agent actually finds and plays it on YouTube over ADB.
  5. Grandpa dozes off and snores. The kid sneaks a channel change. Grandpa wakes up: "I WAS WATCHING THAT!"
  6. Resolution: the kid gives up. "Forget it, I'm going to play outside." Grandpa, satisfied, turns the TV off by itself. The laptop shows the only metric that matters: "Minutes outside: 1".
  7. Twist: the ghost is Kiro. "And yes, he built this app."
- Who is the kid: whoever holds the remote, next to the TV (Bluetooth reaches about 10 metres). If the TV is in the cube, a teammate plays the kid and the presenter narrates; if it is on stage, the presenter plays the kid. A phone page lets a judge be the kid too ("Werner, what do you want to watch?"). Fallback: an AI kid persona, so the demo can run by itself.
- How it works:
  - The kid's voice, hijacking Alexa: the remote's mic only talks to Alexa, so we can't capture it. We don't need to. The kid asks Alexa as usual, Alexa opens the results, and the agent, watching the screen over ADB, sees the "X-Men" results and grandpa steps in. No Alexa skill needed.
  - Optional, only if time is left: a custom Alexa skill ("Alexa, open grandpa") for a real spoken dialogue through the remote, Alexa to Lambda to our agent, answering with Polly voices in SSML. Costs: the developer account must be the one the TV is registered to, the skill locale, and the invocation phrase on every conversation.
  - Phone page: push-to-talk or typed text, as a fallback for the remote and so a judge can play.
  - Grandpa's face: our web page, served by the Lambda, opened in the TV browser over ADB. It shows the "no, no, no", the five shows, and speaks with a Polly voice. The kid can pick a show with the D-pad.
  - Grandpa's hands: ADB tools to open YouTube, type the search, pick the result, go home, and turn the TV off.
  - Moving in: ADB changes the device name, the system font scale and the language, and a one-command restore puts everything back after the demo.
  - Grandpa's eyes: screenshots to Claude with vision, to find the right result on screen and to see what the kid is doing.
  - Stage: the laptop shows the "ghost cam", what the TV shows plus what grandpa is thinking.
  - AWS: Bedrock (Claude with vision), Polly, Lambda and API Gateway, all essential to the experience.
- Comedy bits, ranked by laughs for the effort:

  | Bit | What happens | How | Cost |
  | --- | --- | --- | --- |
  | "I was watching that!" | Grandpa dozes off and snores. The kid changes the channel, grandpa wakes up: "I WAS WATCHING THAT!" | A timer puts him to sleep, ADB detects the app or screen change, play the audio | Low |
  | Tailored "educational" titles | Whatever the kid asks becomes a documentary: Cocomelon is "Melons: A Botanical Mystery", Fortnite is "Medieval Defensive Architecture" | A prompt | Very low |
  | Grandpa's references | "The YouTubes", "the Netflix", the X-Men are "the boys from the factory", he blames the remote's batteries | The persona | Very low |
  | Ghost entrance | Before he appears the screen flashes in inverted colours for a second and the volume dips | Accessibility settings over ADB (check in the spike) | Low |
  | Ouija messages | While the kid searches, the cursor types by itself: "EAT YOUR VEGETABLES" | The ADB keyboard driver | Medium |
  | Haggling with a score | "10 minutes of X-Men if you watch 10 of 'Rocks' first", counteroffers, "Grandpa 3, Kid 1" on the laptop | Negotiation state in the agent session | Low |
  | "WHAT?" | Grandpa is hard of hearing and turns the volume up: "WHAT DID YOU SAY?" | Volume keys over ADB, capped in the room | Very low |
  | Grandpa's memory | "Yesterday you asked for Cocomelon, today X-Men. We are making progress." | Session history | Low |
  | The judges as grandkids | "Werner Vogels? Ah, the cloud fellow. In my day clouds were for rain." | Judge context loaded before the pitch, always affectionate | Very low |
  | Grandpa moves in | The device is renamed "Grandpa's TV", every menu is in huge letters, the language switches to his | Settings over ADB (check in the spike), plus a restore command | Low |
  | Grandpa's own show | One of the five options is "Grandpa's Channel: A History of the Remote Control, 1950 to 1987", slides generated on the spot and narrated by him | The web page and Polly | Medium |

  Top three for the pitch: "I was watching that!" (the surest laugh, almost free), grandpa vs Alexa (the "how did they do that?" moment and the most audacious beat) and the judges as grandkids.
- Build in layers, each one a working demo: (1) kid asks, grandpa vetoes and talks on the TV page; (2) five shows and the negotiation; (3) grandpa plays the compromise on YouTube over ADB; (4) the ending, TV off; (5) Alexa hijack and vision; (6) comedy bits, cheapest first. If only the first three work by 3:30 PM, there is still a pitch.
- Risks: ADB on the venue network (hotspot fallback). Whether ADB can open a URL in the TV browser, turn the TV off, invert colours and change the device name, font scale and language, and whether the Alexa results screen can be detected, all checked in the spike. Voice recognition in a loud room (the phone page also accepts typed text). Volume in the room. The Kiro twist only holds if the team really builds with Kiro.

### Remote Control Freaks

- Pitch: we gave the AI a body. It is a TV. And it can't work the remote.
- Live moment: a judge votes for grandpa. The TV leaves YouTube on its own, grandpa says "now where's the news button?", takes two wrong menus, types "news" letter by letter on the on-screen keyboard, and the teenager grabs the remote halfway through.
- Agent and tools: `press(key)`, `type(text)`, `screenshot()` and `open(app)` over ADB. Claude with vision picks each step, Polly gives each character a voice. Build one agent first (already a full demo), then add the second for the fight.
- Architecture: the agent runs on the cube laptop, because ADB must be on the same network as the TV, and calls Bedrock with the API key. The agent's view (screenshots plus inner monologue) is shown on the laptop, which also solves the stage screen problem.
- Data: none beyond the personas and the vote count.
- Risks: venue Wi-Fi isolating devices (put the TV on the laptop's hotspot). Each step takes 2 to 4 seconds (Haiku, short tasks, and the slowness is part of the joke). DRM video shows black in screenshots (the agent navigates menus, the audience watches the TV).

### Small Talk Kingdom

- Pitch: four hours of hackathon chatter, turned into a civilisation.
- Live moment: the kingdom appears on screen and the presenter zooms into "the War of the Project Name, 1:47 PM".
- Agent and tools: a tool reads what the Bee captured, the agent turns topics, arguments and jokes into world events, the page renders the kingdom.
- Data: Bee conversations.
- Biggest risk: unknown Bee API access.

### Tech Support Live

- Pitch: the support call nobody asked for.
- Live moment: the agent confidently announces it will "optimise the picture" and ends up in the language settings.
- Agent and tools: the same ADB tools as Remote Control Freaks, one persona.
- Biggest risk: same as Remote Control Freaks, with less built-in drama.

## Feasibility spike (15 minutes, before choosing)

1. On the TV: Settings, My Fire TV, About, press the device name 7 times. Then Developer Options, turn on ADB debugging.
2. Put the TV and the laptop on the same network.
3. `brew install android-platform-tools`, `adb connect <tv-ip>:5555`, take a screenshot, press buttons, and time a full screenshot, decide, press loop.
4. For FireStarter, also confirm over ADB: whether media session metadata gives the title for Netflix, Prime and YouTube (`dumpsys media_session`), pause and resume with the media keys, and whether opening the browser and going back leaves the episode where it was.
5. For Remote Possession, also confirm over ADB: opening a URL in the TV browser, turning the TV off, inverting colours, changing the device name, font scale and language and restoring them, and detecting the Alexa results screen (by focused app or screenshot).

## Choice

Team decision: FireStarter on the Fire TV, built in the order above. Remote Possession was the previous choice, and its Alexa hijack, TV page and Kiro close carry over.

Next step: the `spec` skill.
