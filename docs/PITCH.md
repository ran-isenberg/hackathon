# FireStarter: 2-minute pitch

Deck: `presentation/index.html`. Open it in Chrome, press `F` for full screen.

Roles: the **presenter** talks and nothing else. The **driver** runs the deck and the Fire TV switch. **Anna** and **Mark** are two teammates on the sofa with the remote. Replace the names with the real ones in the deck and the script.

Rubric tags: **[C]** Unconventional Creativity (35), **[T]** Technical Novelty (30), **[E]** Entertainment Excellence (25), **[I]** Device and Service Integration (10).

> The demo section assumes the planned features: catching who watched ahead, the vote pause, and the fight-o-meter. Before rehearsal, cut every line about a feature the demo doesn't do live. Claim only what the demo shows.

## Script (about 220 spoken words, leaves room for laughs)

| Time | Slide | Presenter says | Driver does |
|---|---|---|---|
| 0:00 | 1 Title | "Jeff. Swami. We're Team Purple, and we're here about a crisis in the living room." **[E]** | Deck already on slide 1 |
| 0:08 | 2 Problem | "Couples are too happy. Same sofa. Same blanket. Same Netflix profile. Not one argument." **[C]** | Next on "living room" |
| 0:18 | 2 Problem | (beat) "That's not a relationship. That's a screensaver." **[E]** | Next on "That's not", reveals the punchline |
| 0:25 | 3 Solution | "So we built FireStarter. An evil AI that lives inside a Fire TV Stick and keeps your household on its weekly fight quota." **[C] [I]** | Next. The dialog pops up and picks "Not for long" by itself |
| 0:35 | 3 Solution | (point at the dialog) "It even asks the hard questions." | |
| 0:40 | 4 Live | "Meet Anna and Mark. Together six years. Last fight: Tuesday. Unacceptable." | Next, then switch the screen to the Fire TV |
| 0:48 | TV | "They're watching their show together. Like they promised." | Anna presses play |
| 0:55 | TV | "But FireStarter read the watch history. Mark already watched this episode." (beat) "Twice." **[T] [E]** | The exposure appears on the TV. Wait for the laugh |
| 1:08 | TV | "Now it pauses at the most divisive moment and makes them vote." **[C]** | The vote appears |
| 1:15 | TV | "Anna says yes. Mark says no. The fight-o-meter is climbing. Our work here is done." **[E]** | Anna and Mark vote with the remote |
| 1:28 | 5 How | "Under the hood, we turned Fire TV's accessibility layer into a possession layer. The stick reads what you're watching, Amazon Bedrock picks the fight, and Step Functions escalates until you hit quota." **[T] [I]** | Switch back to the deck, next |
| 1:42 | 6 Close | "FireStarter. If you don't fight enough as a family, you need this." **[C]** | Next. The disclaimer plays by itself after 2 seconds |
| 1:47 | 6 Close | (silent, straight face, while the disclaimer reads) | Press `D` if it didn't play |
| 1:58 | | End. | |

**Optional judge moment.** At 1:08 the vote could go to the judges instead: "Jeff, Swami, you've worked together for years. Far too peacefully. Is Die Hard a Christmas movie?" It's the bigger laugh, but it only works if a judge can vote without help. Decide in rehearsal.

## Recovery line

If the TV stalls for 5 seconds, the presenter says:

> "Give it a second. It's going through six years of your watch history."

The driver triggers it again. If it stalls a second time, the presenter says "It's still building the case," and the driver moves on to slide 5.

## Deck keys

| Key | Does |
|---|---|
| Right, Space, Page Down, clicker | Next step or slide |
| Left, Page Up | Back |
| `F` | Full screen |
| `T` | Start the 2:00 rehearsal timer. Press again to hide it |
| `B` | Black screen while switching to the TV |
| `D` | Play the disclaimer again |

## Before going on

- [ ] Team photo saved as `presentation/assets/team.jpg` (16:9) and the names filled in on slide 1.
- [ ] Polly disclaimer recorded: `presentation/make-disclaimer.sh`. Without it, the deck falls back to the browser voice.
- [ ] The Fire TV is visible on the stream: an HDMI capture card into the laptop, or a switcher the driver controls. Test the switch twice.
- [ ] Warm-up run two minutes before going on, so the first Bedrock call isn't the slow one.
- [ ] Fire TV paused at the right spot in the episode, with the screensaver and sleep timer off.
- [ ] Spare batteries in the remote. Fire TV volume set for the room.
- [ ] Deck in full screen at 1280x720. Notifications off, other tabs closed.
- [ ] A second deck tab open on slide 5, in case the first tab gets stuck after the TV switch.

## Rehearsal

- [ ] Three timed runs with `T`. Stop when two in a row end under 2:00.
- [ ] Rehearse the switch from the deck to the TV and back. That's where time goes.
- [ ] One run with a stalled call, so the recovery line sounds natural.
- [ ] Straight faces. Deliver it as a serious product. Don't laugh at your own jokes.
- [ ] Ask someone outside the team what they remember after 10 seconds. If it isn't "watched ahead, twice" or the tagline, cut until it is.
