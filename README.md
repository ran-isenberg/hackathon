# Hackathon starter

## How to play the demo

You can play the FireStarter demo in three ways:

1. **Web browser**: open the prebuilt web version. Nothing to install.
2. **Vega Virtual Device**: install the Vega SDK on macOS and run the Vega app (`pts-frontend`) in the emulator.
3. **Prebuilt APK on your own device**: sideload the APK onto a Fire TV (Fire OS) or an Android device.

The demo flow is the same everywhere: Home, then the **prime vedio** tile, then **Episode 1**, then **Play S1 E1**, which opens the full-screen clip. Opening the player sends one `POST /events` request to the backend.

<details>
<summary><h3>1. Web browser</h3></summary>

- Open `hackathon/pts-firetv-web/index.html` in Chrome. Keep the `img/` folder next to it.
- Controls:
  - Arrow keys move the focus.
  - Enter is OK.
  - Esc or Backspace is Back.
  - Mouse clicks also work.
- If `file://` is blocked, serve the folder instead:

  ```
  cd hackathon/pts-firetv-web
  python3 -m http.server 8080
  # open http://localhost:8080
  ```

- Debugging: the DevTools console shows `[nav] -> ...` and `[events] POST ...`. The request uses `no-cors`, so the page can't read the response. Check the request in the Network tab.

</details>

<details>
<summary><h3>2. Vega Virtual Device (macOS)</h3></summary>

#### Running pts-frontend on vega-virtual-device

Prerequisites:

- The Vega SDK is installed, and `vega --version` prints a version.
- Node 20 or later.
- Your Mac meets the Vega Virtual Device requirements.

**Which package to install (Apple Silicon or Intel Mac).** The build makes three packages: `x86_64`, `aarch64` and `armv7`. Use the **`x86_64`** package on any Mac.

| Your Mac (`uname -m`) | Virtual device CPU | `x86_64` package | `aarch64` package |
| --- | --- | --- | --- |
| Apple Silicon (`arm64`) | `aarch64` | Works (tested) | Works (tested) |
| Intel (`x86_64`) | `x86_64` | Works (native, not tested by us) | Don't use |

The app is JavaScript only, with no native code. That is why the `x86_64` package also runs on the Apple Silicon virtual device. To see the device CPU, run `vega device list`. It prints a line like `VirtualDevice : tv - aarch64 - OS - ...`.

1. Go to the app folder and install dependencies.

   ```
   cd hackathon/pts-frontend
   npm install
   ```

2. Start the virtual device. A window titled "Vega Virtual Device" opens with a remote control on the right.

   ```
   vega virtual-device start --timeout 300   # the first boot can take minutes; the default timeout is 60 s
   vega virtual-device status                # {"running":true,...}
   vega device list                          # e.g. VirtualDevice : tv - aarch64 - OS - amazon-xxxx
   ```

   Wait until it prints "Virtual device ready." To stop the device, run `vega virtual-device stop`. When the device is idle for a while, it switches to an ambient screen. Press any remote button to come back.

3. Build a debug package.

   ```
   npm run build:debug
   # Output: build/x86_64-debug/hellovega_x86_64.vpkg
   ```

4. Install and launch.

   ```
   vega run-app build/x86_64-debug/hellovega_x86_64.vpkg
   # If multiple devices are listed, add: -d <device-serial>   (serial from `vega device list`)
   # Package id: com.hackathon.hellovega   Component id: com.hackathon.hellovega.main
   ```

   A release build works the same way: run `npm run build:release`, then install `build/x86_64-release/hellovega_x86_64.vpkg`. To relaunch the app without reinstalling, run `vega device launch-app --appName com.hackathon.hellovega.main`.

5. (Optional) For JS hot reload, start Metro.

   ```
   npm start
   # Then relaunch the app so it connects to Metro and picks up JS changes
   ```

#### Debugging

- To stream device logs and see the app's `console.log` lines (`[nav]`, `[player]`, `[events]`), run:

  ```
  vega device start-log-stream | grep --line-buffered KeplerScript-JavaScript
  ```

  JS lines can show up 10 to 30 seconds late in the stream, so wait before you decide that a log line is missing. `LocalAssetImageLoader: Cannot load image from non local source` errors are noise, and the images still load.

- To find a crash, look for `Fatal Exception` and `crashed with signal` in the log stream.
- To check, stop or remove the app, run:

  ```
  vega device running-apps | grep hellovega
  vega device terminate-app --appName com.hackathon.hellovega.main
  vega device uninstall-app --appName com.hackathon.hellovega.main
  ```

- To click on the virtual device from the terminal (the screen is 1920x1080), run:

  ```
  vega exec vda shell "inputd-cli mouse_click 324 854"
  ```

- Known limitations:
  - Vega's `Image` loads animated GIFs but does not animate them. The player screen plays JPEG frames from `src/assets/frames/` on a timer instead.
  - `@amazon-devices/react-native-w3cmedia` crashes on this RN 0.83 SDK with `Cannot read property 'ERROR_APP_NONE' of undefined`, so the app does not use it.

#### Troubleshooting

- If the build is broken, run `npm run clean && npm install && npm run build:debug`.
- To restart the virtual device, run `vega virtual-device stop`, then `vega virtual-device start`.
- To relaunch the app, run `vega run-app` again.
- If an old version keeps running, uninstall the app (see Debugging above), then run `vega run-app` again.

</details>

<details>
<summary><h3>3. Prebuilt APK (Fire TV with Fire OS, or Android)</h3></summary>

Download the APK here: [firestarter.apk (Google Drive)](https://drive.google.com/file/d/1-Fl1nJWfP6Z1u-VgXtaZzPoacHcHRCJr/view?usp=sharing). It is not in git because `pts-firetv-apk/build/` is gitignored.

The APK is a debug build of a full-screen WebView that wraps `pts-firetv-web`.

**Fire TV Stick (Fire OS, for example 8.x)**

1. On the TV, go to Settings > My Fire TV > Developer options and turn on **ADB debugging**. If Developer options is hidden, open Settings > My Fire TV > About and select the device name 7 times.
2. Find the TV's IP address under Settings > My Fire TV > About > Network.
3. Install and launch the app from your computer. The computer must be on the same network as the TV.

   ```
   adb connect <tv-ip>:5555
   adb -s <tv-ip>:5555 install -r firestarter.apk
   adb -s <tv-ip>:5555 shell monkey -p com.hackathon.firestarter -c android.intent.category.LEANBACK_LAUNCHER 1
   ```

   The first time you connect, accept the "Allow USB debugging" prompt on the TV. After the install, **FireStarter** shows up in Your Apps. From the repo, `cd hackathon/pts-firetv-apk && ./install.sh <tv-ip>` runs all three commands.

**Android phone or tablet**

- Install with `adb install -r firestarter.apk`. You can also open the downloaded file on the device and allow installs from unknown apps.
- Tap to move through the screens. The system Back button goes back.

**Debugging the APK**

- To see JS console output, run `adb logcat -s FireStarterJS`.
- WebView debugging is on, so you can open `chrome://inspect` in desktop Chrome while the device is connected over adb.

**Rebuilding the APK**

- Run `cd hackathon/pts-firetv-apk && ./build.sh`. The output is `build/firestarter.apk`.
- The script copies `../pts-firetv-web` into the APK.
- It needs JDK 17 and the Android SDK (build-tools 34, platform android-30). Edit the `JAVA_HOME` and `SDK` paths at the top of `build.sh` for your machine.

</details>

---

A skeleton for building an AI agent POC on AWS that is demoable live within 2 hours. It has the folder layout, the `make` commands, Kiro rules and three skills. No application code: you build that on the day.

Stack: AWS CDK (Python), API Gateway HTTP API, Lambda, Strands agent on Bedrock AgentCore Runtime. Serverless, real calls, no mocks.

## Get started

Before the day: install `uv`, Node.js and the AWS CLI, bootstrap CDK, enable Bedrock model access, then run `make dev`. Optionally add ideas to `docs/IDEAS.md`.

On the day, in Kiro or Claude Code:

1. **`/ideas`**: paste the challenge and rubric. It tops up your ideas, develops the best four, grades and compares them, and the team picks one.
2. **`/spec`**: turns the chosen idea into `.kiro/steering/spec.md`. Commit it. Every Kiro and Claude Code session now builds from it.
3. **Build** against the spec, then `make deploy` and `make e2e` until the demo script runs live from the public URL.
4. **`/pitch`**: writes the 60-second script, who clicks what, three slides and the recovery line. Rehearse live.

## Timeline

| Clock | Do | Done when |
| --- | --- | --- |
| 0:00 to 0:15 | `/ideas`, `/spec` | Spec committed |
| 0:15 to 0:40 | Thinnest end-to-end path deployed | Demo line 1 works from the public URL |
| 0:40 to 1:20 | Build the rest of the demo script | Demo lines 1 to 4 work |
| 1:20 to 1:40 | Integrate, `make e2e` | Golden prompts pass |
| 1:40 to 2:00 | Freeze, `/pitch`, rehearse live | Demo runs live twice in a row |

## Commands

| Command | Does |
| --- | --- |
| `make dev` | Install dependencies |
| `make lint` | Ruff fix and format |
| `make unit` | Run unit tests |
| `make build` | Package everything into `.build/` |
| `make deploy` | Build and deploy, outputs to `.build/outputs.json` |
| `make e2e` | Run the golden prompts against the deployed URL |
| `make pr` | lint, unit, deploy, e2e |
| `make watch` | `cdk watch` for fast redeploys |
| `make url` | Print the stack outputs |
| `make destroy` | Delete the stack |

## What is in the repo

```text
.kiro/steering/hackathon-mode.md   rules: simplest thing, no mocks, live demo, suggest then ask
.kiro/steering/stack.md            the stack, layout and conventions
.kiro/steering/spec.md             the spec template, filled by /spec
.kiro/skills/                      ideas, spec, pitch
CLAUDE.md                          Claude Code rules: imports the three steering files
.claude/skills/                    the same three skills for Claude Code
docs/examples/                     a filled-in example spec
docs/agentcore-notes.md            AgentCore and Strands details for building
docs/PRESENTATION_TIPS.md          how to pitch and demo in 60 seconds
docs/IDEAS.md                      idea bank, read and written by /ideas
service/, cdk/, web/, tests/       where the code goes
```

The rules live once, in `.kiro/steering/`, and `CLAUDE.md` imports them. The skills exist twice, in `.kiro/skills/` and `.claude/skills/`: if you edit one, copy it to the other.
