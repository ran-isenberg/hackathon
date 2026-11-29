# tv-android (experimental)

An experiment to test building an APK and installing it on a Fire TV Stick that runs Fire OS (Android). It is not the Vega app: that lives in `tv/` and only runs on Vega OS or the Vega emulator.

The app is one Activity with a WebView that loads the deployed stage page full screen. It swaps the season and episode boxes for pickers so the remote can drive them.

## 1. One-time setup on the laptop (macOS)

```sh
brew install openjdk@17
brew install --cask android-commandlinetools
sdkmanager "platform-tools" "platforms;android-36" "build-tools;36.0.0"
```

The SDK lands in `/opt/homebrew/share/android-commandlinetools`. Put `adb` on your PATH for this shell:

```sh
export PATH="/opt/homebrew/share/android-commandlinetools/platform-tools:$PATH"
```

## 2. Compile the APK

From the repo root:

```sh
sh tv-android/build.sh
```

The script compiles the resources and manifest (`aapt2`), compiles the Java (`javac`), converts it to dex (`d8`), then aligns and signs the APK with a throwaway debug key. No Gradle.

Output: `tv-android/build/firestarter.apk`.

If your SDK or JDK is somewhere else, set `ANDROID_HOME` or `JAVA_HOME` before running it.

## 3. One-time setup on the Fire TV Stick

1. Settings > My Fire TV > About: select the device name seven times until it says you are a developer.
2. Settings > My Fire TV > Developer Options: turn on ADB Debugging.

## 4. Connect to the stick

Either plug the stick's USB cable into the laptop, or connect over Wi-Fi with the stick's IP address (Settings > My Fire TV > About > Network):

```sh
adb connect <stick-ip>:5555
```

Accept the "Allow USB debugging" prompt on the TV, then check the stick is listed as `device`:

```sh
adb devices
```

If more than one device is listed (for example an emulator), add `-s <serial>` after `adb` in the commands below.

## 5. Install and launch

```sh
adb install -r tv-android/build/firestarter.apk
adb shell am force-stop com.firestarter.tv
adb shell am start -n com.firestarter.tv/.MainActivity --es device firestick-demo-05
```

- `--es device <id>` is optional and sets the device id on the page. The force-stop makes a running app pick up a new id.
- On the TV the app is named FireStarter. Find it in Your Apps, or under Settings > Applications > Manage Installed Applications.

To remove it: `adb uninstall com.firestarter.tv`.

## Notes

- The API URL is hard-coded in `src/com/firestarter/tv/MainActivity.java`. Change it there and rebuild.
- The app does not capture playback from other apps or draw over them.
