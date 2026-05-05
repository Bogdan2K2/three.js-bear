# three.js-bear

Interactive 3D bear demo built with Three.js.

The scene now includes procedural terrain, more natural conifer trees, a deeper
flowing river with river stones, keyboard and mouse interaction, custom geometries, procedural textures,
an external OBJ campfire model, dynamic lights, dat.gui controls, and a particle
system for fire sparks.

## Run locally

Open `BEAR.html` in a browser.

For the strict external OBJ loading path, run a small local server and open the
served page:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/BEAR.html`.

The page also includes an external JavaScript fallback for the campfire model,
so it still works when opened directly from disk.

## Preview

### Overview

![Bear overview](assets/bear-overview.png)

### Square view

![Bear square view](assets/bear-square.png)

## Controls

- `W` / `S`: Move
- `A` / `D`: Turn
- `Space`: Jump
- `1`: Idle
- `2`: Wave
- `3`: Dance
- `Q` / `E`: Camera zoom
- Mouse drag: Orbit camera
- Mouse click on ground: Move bear to target

## Evaluation checklist

- Base Three.js scene with multiple 3D objects
- External model: `assets/campfire.obj`, parsed with `lib/SimpleOBJLoader.js`
- Keyboard and mouse object control
- Materials, procedural canvas textures, bump maps, shadows, and multiple lights
- Complex custom geometry: procedural terrain chunks, river mesh, and constructed bear
- Deeper flowing river with animated water texture, carved banks, and stones
- Particle system: animated campfire sparks
- dat.gui controls for colors, movement, camera, particles, model visibility, and fire light
