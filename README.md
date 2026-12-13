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

## Saving

Progress is saved to `localStorage` (key `ussim3d`) when you return to the warehouse or press Save.

## License

MIT
