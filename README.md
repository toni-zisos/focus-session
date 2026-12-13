# Focus Session

**A focus timer with Pomodoro mode for Chrome, Brave and Firefox, in 5 styles.**

[![Chrome Web Store](https://img.shields.io/badge/Chrome_Web_Store-Install-4285F4?logo=googlechrome&logoColor=white)](https://chromewebstore.google.com/detail/focus-session/anockleojhpmfeagebgiinobigekcfko) [![Firefox Add-ons](https://img.shields.io/badge/Firefox_Add--ons-Install-FF7139?logo=firefoxbrowser&logoColor=white)](https://addons.mozilla.org/en-US/firefox/addon/focus-session/)

Set how long you want to work or browse, and Focus Session counts down while you focus. When the time is up, you get a notification, a gentle sound and a small window that tells you it's time for a break.

![Focus Session in its 5 styles: Orbit Nova, Classic, Pulse, Sprout and Ocean](screenshots/styles.png)

## What's new in 1.2

- **Choose your Pomodoro length:** 15, 25, 30, 50 or 60 minutes. Sessions of 50 and 60 minutes get a 10-minute break.
- **Notes:** write what you are working on with the 📝 button. Your note appears again when the time is up, so you know where you left off.
- **Badge:** the extension icon shows how many minutes are left.
- **Settings page (⚙️):** turn the sound and the badge on or off.
- **New style: Ocean**, calm deep blue with bubbles and waves.

## What's new in 1.1

- **Pomodoro mode:** 4 rounds of 25 minutes focus, with a 5-minute break after each round and a 15-minute break after round 4.
- You decide when each break and each new round starts, with the **Start break** and **Continue** buttons.
- A label shows your current round or break.
- Every finished focus round adds a tree to your forest. Breaks don't.

## Styles

| Style | What you see |
| --- | --- |
| **Orbit Nova** (default) | A planet travels along a neon orbit while 25 stars fade as time passes. |
| **Classic** | A timeless watch face with golden hands. |
| **Pulse** | A heartbeat line and 25 bars that count down your session. |
| **Sprout** | A tree grows from a seed while you work. Finish the session and it joins your forest. |
| **Ocean** | Calm deep blue water with light rays, bubbles and waves. |

Every style has its own colours, font, background and a real-time clock.

## Grow your own forest (Sprout)

- Every completed session adds a new tree to your forest.
- Each tree is different from the one before it.
- Stopping early doesn't count: the forest shows the work you really finished.
- Every 25 trees make a full forest, and Focus Session counts how many forests you have grown.

![The Sprout style: a tree grows while you work and joins your forest when time is up](screenshots/forest.png)

## Features

- Quick presets: 5, 15, 25 and 50 minutes, or any time you choose
- Start, Pause, Resume and Stop
- Pomodoro mode: 4 rounds of 15, 25, 30, 50 or 60 minutes, with short breaks and a 15-minute break after round 4
- You choose when each break and each new round starts
- Real-time clock in every style and in both windows
- Desktop notification and sound when time is up
- Remembers your favourite style
- Keeps running even when the popup is closed
- Works offline: fonts and images are included in the extension
- Notes window to remember what you are working on
- Minutes left on the extension icon (badge)
- Settings page: sound and badge on or off

## Privacy

Focus Session collects no personal data and makes no network requests. Your settings and your forest are stored only on your own device, with `chrome.storage.local`. Read the full [privacy policy](PRIVACY.md).

## Install

- **Chrome / Brave / Edge:** [Chrome Web Store](https://chromewebstore.google.com/detail/focus-session/anockleojhpmfeagebgiinobigekcfko)
- **Firefox:** [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/focus-session/)

## Install from source (developer mode)

First, download this repository (**Code → Download ZIP**) and unzip it.

**Chrome / Brave / Edge**

1. Open `chrome://extensions` (or `brave://extensions`).
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and choose the unzipped folder (the one with `manifest.json` inside).
4. Pin Focus Session to your toolbar and click its icon.

**Firefox**

1. Open `about:debugging` and click **This Firefox**.
2. Click **Load Temporary Add-on…** and choose the `manifest.json` file.
3. Pin Focus Session from the extensions menu (🧩). Temporary add-ons are removed when Firefox closes.

## Built with

- HTML, CSS and JavaScript
- Chrome Extensions Manifest V3: `alarms`, `notifications`, `storage`
- One codebase for Chromium browsers and Firefox (`service_worker` + `scripts` background, Firefox `gecko` settings)
- SVG for the orbit, the pulse line, the clock hands and the trees

## Project structure

```
focus-session/
├── manifest.json     the extension's name, version and permissions
├── popup.html        the popup window
├── popup.js          timer logic, Pomodoro, styles, orbit, bars, tree and forest
├── done.html         the "Time is up!" window
├── done.js           sound, note, buttons (OK, Start break, Continue) and forest
├── notes.html        the Notes window
├── notes.js          saves your note
├── options.html      the settings page
├── options.js        sound and badge settings
├── background.js     alarm, notification, new tree, badge
├── clock.js          real-time clock (shared)
├── trees.js          the 5 kinds of trees (shared)
├── style.css         the 5 styles and the layout
├── backgrounds/      background images
├── clocks/           clock faces
├── fonts/            fonts and their licences
├── screenshots/      images for this README
├── README.md
├── icon_focus.png
└── sound_2_marimba.wav
```

## Roadmap

- 2 more styles
- Statistics and a daily goal
- Keyboard shortcut
- Greek language
- Analog clock option

## Credits

Fonts: [Orbitron](https://fonts.google.com/specimen/Orbitron), [Outfit](https://fonts.google.com/specimen/Outfit), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) and [Nunito](https://fonts.google.com/specimen/Nunito), all under the SIL Open Font License (see the `fonts` folder).

---

Made by [toni-zisos](https://github.com/toni-zisos) while learning to code.
