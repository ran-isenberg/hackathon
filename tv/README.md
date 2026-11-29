# FireStarter TV app

A React Native for Vega app (Vega SDK 2.0) that runs on the Vega Virtual Device or a Vega OS Fire TV Stick.

## One-time setup (macOS, Apple Silicon)

```bash
[[ $(arch) == "arm64" ]] && softwareupdate --install-rosetta --agree-to-license
brew install binutils coreutils gawk findutils grep jq lz4 gnu-sed watchman
curl -fsSL https://sdk-installer.vega.labcollab.net/get_vvm.sh | bash && source ~/vega/env
vega --version
```

- Node 20 or later is required (see `engines` in `package.json`).
- No Developer Portal sign-in is needed for the install.
- Close VS Code before installing. The installer adds `source "$HOME/vega/env"` to your shell files, so new terminals have `vega` on the PATH.
- Let the installer finish. If it is interrupted, the SDK can be marked installed while the virtual device is missing (see Troubleshooting).

## Run on the Vega Virtual Device

From this folder:

```bash
npm install
npm run build:app
vega virtual-device start
vega run-app build/aarch64-release/firestarter_aarch64.vpkg com.firestarter.app.main --deviceId VirtualDevice
```

After a code change, run `npm run build:app` and the `vega run-app` line again. The virtual device can stay running.

Stop the virtual device with `vega virtual-device stop`, or close its window.

| Remote button | Keyboard key |
| --- | --- |
| Select | Enter |
| Up, Down, Left, Right | Arrow keys |
| Back | Esc |
| Home | F1 |
| Menu | F2 |
| Play/Pause | F4 |

## Build output

`npm run build:app` builds one package per CPU type:

| File | Use it for |
| --- | --- |
| `build/aarch64-release/firestarter_aarch64.vpkg` | Virtual device on an Apple Silicon Mac |
| `build/x86_64-release/firestarter_x86_64.vpkg` | Virtual device on an Intel Mac |
| `build/armv7-release/firestarter_armv7.vpkg` | Fire TV Stick (not yet tested) |

The app's component ID is `com.firestarter.app.main`, from `manifest.toml`.

## Run on a Fire TV Stick (not yet tested)

The stick needs a TV or monitor with HDMI for setup, and it must run Vega OS. Check Settings > My Fire TV > About > your device name > Software Version.

1. Plug the stick into the display by HDMI and into the Mac by USB. Pair the remote, join Wi-Fi and register it.
2. Go to Settings > My Fire TV > About and press the center button on the device name 7 times. Back out, then open Developer options > Developer Mode > Continue. Note the 6-digit code.
3. Run `vega devmode login` and sign in with your Amazon Developer account in the browser. Then run the enable step with the code. `vega devmode --help` lists the exact command. The stick reboots.
4. Install and launch:

   ```bash
   vega device --help        # find the command that lists devices and shows the serial
   vega run-app build/armv7-release/firestarter_armv7.vpkg com.firestarter.app.main --deviceId <serial>
   ```

   If the install rejects the CPU type, try the aarch64 package.

## Troubleshooting

- **`vega: command not found`**: run `source ~/vega/env` or open a new terminal.
- **`Vega Virtual Device not found at .../vvd/images/tv`**: the virtual device download didn't finish. Reinstall the SDK:

  ```bash
  vega sdk uninstall 2.0.15159
  vega sdk install 2.0.15159
  ```

- **The virtual device times out on boot**: use `vega virtual-device start --timeout 180`.

## Web page option

The SDK also has a `vegaWebview` template (`vega project generate -t vegaWebview --uri <url>`), which loads a web page full screen. Use it if the FireStarter UI is built as the backend's `index.html`.
