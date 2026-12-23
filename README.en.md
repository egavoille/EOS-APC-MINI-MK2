<h1 align="center"><img src="docs/logo/logo-en.png" alt="APC mini mk2 → Eos" width="440"></h1>

<p align="center">
  <b>Control an ETC Eos console with an Akai Professional APC mini mk2.</b><br>
  Pads, buttons, faders and LEDs remapped in the browser, dependency-free OSC relay, Windows and macOS.
</p>

<p align="center"><a href="README.md">Version française</a></p>

<p align="center"><img src="docs/screenshots/interface-en.png" alt="Interface" width="900"></p>

## Features

- **64 RGB pads, 16 buttons, 9 faders**: set up each control by clicking it on the controller drawing.
- **Pages**: each page gives the pads another role (cues, macros, subs, palettes, keypad…). A control can also be **the same on every page** (∞).
- **SHIFT**: the Shift button gives every pad and button a second action.
- **Eos actions**: keys, cues, macros, submasters (bump and level), faders (Go, Stop/Back, level, bank page), playback master, channel or group select, palettes and presets, command line, page change, custom OSC.
- **All 1,146 Eos keys**: full searchable list, or an on-screen **ETC Ion Xe keyboard** where you click a key to assign it.
- **Eos fader pages**: each fader can target a given fader page of the console, or follow the current bank.
- **LED animations**: 39 effects and 42 ready-made animations (fire, rain, radar, police lights, heart, countdown…), started from any pad or button on top of its Eos command.
- **Fader meter mode** (optional): when a fader moves, the pad column above it shows its level.
- **LEDs**: each pad colour is free and lights up on the controller. Dim at rest, full when pressed, on the **active cue**, the **active page** or a raised bank fader; the **pending cue** blinks.
- **Fader pick-up**: after a page change, a fader only acts once it has passed its new target value (yellow mark on the drawing).
- **Console feedback**: active and pending cue, command line, bank fader names and levels.
- **Number the next pads**: lays out 64 cues, macros or subs in one go from a starting number.
- **Play mode** to try without the controller, **MIDI / OSC monitor**, configuration export / import.
- **10 languages** (French, English, Spanish, Italian, German, Russian, Portuguese, Dutch, Japanese, Simplified Chinese) and **27 themes**.

## Requirements

- **Node.js 16 or newer** (LTS recommended): <https://nodejs.org>. No other dependency.
- **Chrome or Edge**: Web MIDI does not work in Safari.
- An **ETC Eos** console (or Nomad) on the network, with OSC enabled.

## Installation

1. Download the project (**Code › Download ZIP**) and unzip it.
2. Plug the APC mini mk2 in over USB.
3. Start it:
   - **Windows**: double-click `start.bat`.
   - **macOS**: double-click `start.command`. If macOS blocks it: right-click › Open, or in Terminal: `chmod +x start.command`.
   - Or from a terminal in the folder: `npm start`.
4. The page opens at <http://localhost:8767>. Keep the relay window open.

Chrome asks for **SysEx** permission: accept it, it lets the pads light up in full RGB colours. Without it, pads use the closest colour of the controller palette.

Port 8767 lets the app run alongside Launch Control XL 3 → Eos (8765) and nanoKEY2 → EOS (8766). To change it: `PORT=8768 node server.js`.

## Eos settings

In *Setup › System › Show Control › OSC* (and in the Shell/ECU, enable “UDP Strings & OSC” on the network interface):

| Setting | Value |
|---|---|
| OSC RX | on, UDP port **8000** |
| OSC TX | on, UDP port **8001** |
| OSC UDP TX IP | this computer's address (shown on the page) |

Then enter the console IP on the page and click **Apply**: the “Eos responding” light turns green.

## Default mapping

| Control | Action | With SHIFT |
|---|---|---|
| Right-hand buttons 1–5 (Clip Stop … Select) | pages 1–5 (green LED = active page) | |
| Drum / Note | previous / next page | |
| Stop All Clips | **GO** | Stop/Back |
| Bottom buttons 1–8 | Go of bank fader 1–8 (red LED when the fader is up) | Stop/Back of the fader |
| Faders 1–8 | bank faders 1–8 | |
| Fader 9 | playback master (Eos fader 0) | |
| Shift | SHIFT | |

Pages: **Cues** (cues 1–64 of list 1), **Macros** (1–64), **Subs** (bumps 1–64), **Palettes** (intensity, focus, colour, beam 1–16), **Keypad** (Live, Blind, Chan, Group, digits, Thru, @, Full, Out, Enter, Clear, Record, Update, Last, Next, Stop, Go…).

## Usage

1. **Click a control** on the drawing (or press the real controller: *Follow the APC Mini* selects it).
2. In the editor, pick the **action type** and its settings. The exact message sent to the Eos is shown below; *Test* sends it.
3. The **With SHIFT** block sets the second action. Empty, SHIFT + the control does the normal action.
4. The **LED** block sets the pad colour and behaviour (automatic, always on, off).
5. The **Animation** block picks the animation the control plays on the pads.

Everything is saved automatically in the browser. *Export* / *Import* back up or copy a configuration. With an **Eos user** set, addresses become `/eos/user/<n>/…`.

### Eos keys

For the *Eos key* action, the **⌨ Ion Xe** button opens the console keyboard. Click a key to assign it; the search box below gives access to all 1,146 keys.

<p align="center"><img src="docs/screenshots/clavier-ion-xe-en.png" alt="Ion Xe keyboard" width="800"></p>

### Fader pages and Grand Master

A fader, a fader Go or a fader Stop/Back has an **Eos fader page** field: a fixed page from 1 to 100, or **Bank** to follow the Bank buttons.

The playback master (fader 0) is **not** the Grand Master. To drive a Grand Master placed on a console fader, use the fader action with its page and number.

### Animations and meter mode

The **✦ Animations** button opens the editor: effect, two colours, speed, trigger (once, while held, on/off) and area (grid, pad, row, column). The preview runs live and *Test on the APC Mini* plays the animation on the controller.

<p align="center"><img src="docs/screenshots/animations-en.png" alt="Animation editor" width="800"></p>

**Fader meter mode** is switched on in the Connection block, with its display time. The master uses the right-hand button column.

<p align="center"><img src="docs/screenshots/vumetre.png" alt="Fader meter mode" width="49%"></p>

## Good to know

- **Windows**: a MIDI port can only be opened by one app at a time. Close Ableton or any other software using the APC.
- If the controller switches to **Note** or **Drum** mode (Shift + Note / Drum), the page puts it back in Session mode.
- A pad release always matches its press, even if the page or SHIFT changed in between (no “stuck” Eos key).
- APC mini mk2 MIDI: pads notes 0–63 (0 = bottom left), bottom buttons 100–107, right-hand buttons 112–119, Shift 122, faders CC 48–56, all on channel 1. RGB colours via SysEx `F0 47 7F 4F 24 …`.

## Languages

The first launch follows the browser language; the flag menu at the top right changes it. Not all translations have been checked by a native speaker, Japanese and Chinese in particular: corrections are welcome (`i18n.js`).

## Themes

<p align="center"><img src="docs/screenshots/themes.png" alt="Themes" width="900"></p>

## License and credits

- Code under the **MIT** license ([LICENSE](LICENSE)). Fonts under the **SIL Open Font License 1.1** (licenses in `fonts/`).
- Themes, relay and architecture from [Launch Control XL 3 → Eos](https://github.com/egavoille/EOS-Novation-XL3); pages and SHIFT inspired by [nanoKEY2 → EOS](https://github.com/egavoille/KORG-NANOKEY2-EOS).

**Disclaimer**: independent project, not affiliated with Akai Professional / inMusic or ETC. Akai Professional, APC and ETC Eos are trademarks of their respective owners. Product names are only used to identify compatible hardware.
