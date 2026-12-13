# Ultimate Sound System Simulator 3D

A browser-based 3D game about running a Philippine sound system company. Buy gear (placed and wired automatically), travel to events around Passi City and Iloilo, play music and earn money.

Built with [Three.js](https://threejs.org/) r128 (loaded from cdnjs) and the Web Audio API. No build step, no npm.

## Run it

- **Locally:** serve the folder (for example `python3 -m http.server 8000`) and open `http://localhost:8000`. Opening `index.html` directly also works.
- **GitHub Pages:** push the repo, then Settings > Pages > Deploy from branch > `main` / `(root)`. Live at `https://<username>.github.io/<repo>/`.

## Project structure (one flat folder)

```
sound-system-simulator-3d/
├── index.html
├── style.css
├── manifest.json
├── icon-192.png
├── icon-512.png
├── utils.js
├── catalog.js
├── state.js
├── renderer.js
├── models.js
├── items.js
├── environment.js
├── audio.js
├── wiring.js
├── studio.js
├── controls.js
├── gear.js
├── actions.js
├── rig.js
├── save.js
├── ui.js
├── input.js
├── main.js
├── .nojekyll
├── .gitignore
├── LICENSE
└── README.md
```

Scripts are plain (non-module) files that share one global scope, so the load order in `index.html` matters: utils, catalog, state, renderer, models, items, environment, audio, wiring, actions, rig, save, ui, input, studio, controls, gear, main.

## Controls

| Action | Desktop | Touch |
|---|---|---|
| Move / run | WASD / Shift | Joystick / Run |
| Look | Mouse (click game first) | Drag right side |
| Grab, place, connect | E or click | E |
| Rotate item | R | Rot |
| First / third person | V | Cam |
| Cable mode | C | Cable button |
| Shop / Mixer / Truck / Menu | B / M / T / P | On-screen buttons |
| Back | Esc / Backspace | ‹ Back (or phone Back) |
| Run all cables | Auto-Install button | Auto-Install button |

## How to play

1. Open the Shop (B) and tap **Starter rig**, or buy single items. Each one is placed and wired at once.
2. Open Venues (T) and pick a place. All your gear arrives already set up.
3. Open the Mixer (M), press Play and hold the target dB to get paid. The hint in the top-left says what is missing.
4. Pick up (E) and put down gear to move it, or sell it for 70% while carrying it. Cable mode (C) is there for manual wiring.

**Pro setup** and **Battle setup** (menu or Shop) load a complete, wired system at a venue: just tap Play. The Battle setup uses MCV and TN24 bass boxes. **Unlock all** (menu) is on by default: every item is free with no level lock.

Progress saves automatically and loads when you open the game.

## Modes

Career, Sound System Battle, Professional Concert, Mobile Disco, DJ Competition, Fiesta Events, Free Build, Free Roam.

## Expanding the catalog

Edit `catalog.js` or push entries at runtime:

```js
CAT.push({id: CAT.length, t: 'speaker', n: 'My Custom Speaker 500', p: 25000, w: 1500, lv: 1});
```

Types: `speaker, sub, amp, mixer, light, gen, dsp, mic, cable, conn, truss, stage, led, tool, mcv, tn24`. Add new locations in `LOC` and new event rules in `REQ` (same file).

## Graphics

Physically based rendering with procedural textures (concrete, wood, grass, brushed metal, tolex, perforated grilles), baked environment reflections, soft shadows, ACES filmic tone mapping, and in **Realistic** mode: 4x MSAA, HDR bloom on lights and LED walls, vignette and film grain. Equipment has rounded tolex cabinets, see-through perforated grilles over lathe-turned speaker cones, rack gear with LEDs, and par cans with volumetric light beams. Toggle **Graphics** in the menu. Phones default to Standard for speed. Realistic mode loads post-processing scripts from jsDelivr (pinned to three@0.128.0) and falls back to Standard automatically if they cannot load.

## Your own music

Open the Mixer (M), press **+ Add your music**, and pick MP3, WAV, OGG or M4A files from your phone or PC. Choose **Play this** on a track. Your music goes through the in-game speakers, amps, bass and treble, and the speaker cones, lights and crowd react to its bass. Tracks play one after another. Your music is saved on your phone or PC (in the browser's IndexedDB), so it is still there after reloading. Use the ✕ button next to a track to remove it. The built-in beats are still available as a fallback.

## Landscape mode

The game is built for landscape. On phones in portrait it shows a rotate prompt. Press **Fullscreen / Landscape** in the menu (or touch the screen once) to go fullscreen and lock landscape on Android. On iPhone, rotate manually or use Share > Add to Home Screen to launch it fullscreen. `manifest.json` sets landscape and fullscreen for installed use.

## Install as an app

Host over https (GitHub Pages works), open the menu and press **Install app**. 

## Brands

Amplifiers come only from Broadway, Turbulence, Hurricane and Live: 5 models each, from 1,000 W to 50,000 W. Other gear uses Turbulence, Hurricane, Live, Joson, Broadway, DV Audio and JBL. Generators go up to about 60 kW so the biggest amplifiers can run. Names belong to their owners; this game is not affiliated with them, and all specs and prices are made-up game values.

## Saving

Progress is saved automatically to `localStorage` (key `ussim3d`).

## License

MIT

## Controls update

- You can no longer walk through speakers, amps or racks: you slide along them, and if gear lands on you, you are moved out.
- Arrow keys also look around. A gamepad works too: left stick move, right stick look, A grab/place, X rotate, Y camera, B cable mode, RB play/stop, Select mixer, Start menu, stick click or RT to run.

## Speakers, wiring, processors, mixers

- The only speakers sold and used in setups are the **MCV Box** (black bass bin, silver corners) and the **Bullet Box** (colored horn + bullet). Older saves that contain other cabinets still load.
- Every device has a labeled rear panel (green IN, orange OUT, blue AC). Cables plug OUT of the source and IN to the target with a visible plug. When a device has more cables than jacks, they share a jack (like a splitter).
- DSP racks use a 1U speaker-management layout (LCD, in/out meters, mute buttons). Mixers use a digital-console layout (channel faders, screen, main fader that follows Master). The shop also lists dbx DriveRack PA2, Behringer DCX2496 Crossover, Behringer X32 and X32 Compact (game prices are made up).
- Third-person camera: looking at the sky no longer drops the camera under the floor.
