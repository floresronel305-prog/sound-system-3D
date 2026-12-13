# Ultimate Sound System Simulator 3D

A browser-based 3D game about running a Philippine sound system company. Buy gear, load the truck, drive to events around Passi City and Iloilo, wire the rig, play music and earn money.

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
├── sw.js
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
├── actions.js
├── save.js
├── ui.js
├── input.js
├── main.js
├── .nojekyll
├── .gitignore
├── LICENSE
└── README.md
```

Scripts are plain (non-module) files that share one global scope, so the load order in `index.html` matters: utils, catalog, state, renderer, models, items, environment, audio, wiring, actions, save, ui, input, main.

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

1. Open the shop (B) and buy equipment. It appears on the warehouse floor.
2. Pick it up (E) and place it in the yellow zone to load the truck.
3. Press T and pick a destination. Gear unloads beside the truck.
4. Place equipment. Items stack and snap to a grid. Stage decks raise gear.
5. Press C for cable mode. Generator to mixer, amps and lights = power. Mixer to amp to speakers and subs = signal.
6. Press M, press Play, raise the master volume, and hold the target dB to get paid.
7. Return to the warehouse to autosave, upgrade and take bigger jobs.

## Modes

Career, Sound System Battle, Professional Concert, Mobile Disco, DJ Competition, Fiesta Events, Free Build, Free Roam.

## Expanding the catalog

Edit `catalog.js` or push entries at runtime:

```js
CAT.push({id: CAT.length, t: 'speaker', n: 'My Custom Speaker 500', p: 25000, w: 1500, lv: 1});
```

Types: `speaker, sub, amp, mixer, light, gen, dsp, mic, cable, conn, truss, stage, led, tool`. Add new locations in `LOC` and new event rules in `REQ` (same file).

## Graphics

Physically based rendering with procedural textures (concrete, wood, grass, brushed metal, tolex, perforated grilles), baked environment reflections, soft shadows, ACES filmic tone mapping, and in **Realistic** mode: 4x MSAA, HDR bloom on lights and LED walls, vignette and film grain. Equipment has rounded tolex cabinets, see-through perforated grilles over lathe-turned speaker cones, rack gear with LEDs, and par cans with volumetric light beams. Toggle **Graphics** in the menu. Phones default to Standard for speed. Realistic mode loads post-processing scripts from jsDelivr (pinned to three@0.128.0) and falls back to Standard automatically if they cannot load.

## Your own music

Open the Mixer (M), press **+ Add your music**, and pick MP3, WAV, OGG or M4A files from your phone or PC. Choose **Play this** on a track. Your music goes through the in-game speakers, amps, bass and treble, and the speaker cones, lights and crowd react to its bass. Tracks play one after another. Uploaded music is not saved between sessions, so add it again after reloading. The built-in beats are still available as a fallback.

## Landscape mode

The game is built for landscape. On phones in portrait it shows a rotate prompt. Press **Fullscreen / Landscape** in the menu (or touch the screen once) to go fullscreen and lock landscape on Android. On iPhone, rotate manually or use Share > Add to Home Screen to launch it fullscreen. `manifest.json` sets landscape and fullscreen for installed use.

## Install as an app

Host over https (GitHub Pages works), open the menu and press **Install app**. When you change files, `sw.js` fetches the new version whenever you are online.

## Brands

Turbulence, Hurricane, Live, Joson, Broadway, DV Audio and JBL. Names belong to their owners; this game is not affiliated with them, and all specs and prices are made-up game values.

## Saving

Progress is saved to `localStorage` (key `ussim3d`) when you return to the warehouse or press Save.

## License

MIT
