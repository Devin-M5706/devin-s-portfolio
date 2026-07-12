# About Tab — First-Person 3D Map Design

**Date:** 2026-07-12
**Status:** Approved pending user review

## Goal

Replace the ABOUT tab's 2D layout with an explorable low-poly 3D map (Valorant Haven Site C) rendered in first-person. Visitors click the ground to walk around and click glowing hotspot beacons to discover facts about Devin (the existing `aboutMe` hobby content). Finding all hotspots is lightly gamified with a "FOUND x/7" tracker.

## Asset

- File: `public/models/haven-site-c.glb` (8.6 MB)
- Source: "Site C Haven (Valorant Low Poly)" by Suhigaray on Sketchfab
  (https://sketchfab.com/3d-models/site-c-haven-valorant-low-poly-06f7449b2a0c409691487ae21444c747)
- **License: CC-BY-4.0 — attribution required.** A credit line is added to the
  About tab overlay (small text, bottom corner) linking the model title and author.
- Contents: 651 nodes / 309 meshes / 67 flat-color materials, no textures, no
  Draco/Meshopt extensions (plain `useGLTF` works).
- Floor meshes are grouped under the node named `Sols` (`sols_aiStandardSurface21_0`,
  `sols2_sol_clair_0`, `sols3_herbe_0`). These are the only raycast targets for
  click-to-move.
- Raw coordinates are FBX centimeter-scale (bounds span ~11,000 units). On load,
  the scene is auto-normalized: compute `Box3`, recenter to origin, uniform-scale
  so the map's largest horizontal dimension is ~50 world units. Eye height and all
  hotspot coordinates are expressed in normalized units.

## Architecture

New folder `src/valorant/about3d/`:

| File | Responsibility |
|------|----------------|
| `About3DMap.jsx` | Top-level component rendered by the ABOUT tab. WebGL support check, `<Canvas>` setup (DPR clamp 1–1.5, fog, sky color), `<Suspense>` with a Valorant-styled loading overlay, and the 2D UI overlays (kicker, fact card, tracker, credit line). |
| `HavenScene.jsx` | Loads the GLB via `useGLTF`, applies normalization (center + scale), exposes the `Sols` floor meshes via ref/context for raycasting, renders lighting (hemisphere + directional, no shadows needed for flat-shaded low poly). |
| `PlayerControls.jsx` | First-person camera rig. Click/tap on floor meshes → glide to that point at eye height (GSAP, ~1s, eased, capped max distance per click). Drag (pointer move while held) → look around (yaw free, pitch clamped ±60°). Handles the "fly to hotspot view" and "return control" transitions. |
| `Hotspot.jsx` | One glowing beacon: floating rotating diamond + pulsing ring at ground level, Valorant accent colors, hover = brighten + cursor pointer, found = dimmed/checked state. Click → notify parent. |
| `FactCard.jsx` | DOM overlay (not in-canvas) styled like existing `val-panel cut-both` cards: kicker, title, blurb, accent bar, close X. Slide-in animation reusing existing `anim-slide-in` patterns. Esc or X closes. |
| `AboutTabClassic.jsx` | The current `AboutTab.jsx` content, renamed and kept intact. Rendered as the fallback when WebGL is unavailable. |

`src/valorant/AboutTab.jsx` becomes a thin switch: WebGL available → `About3DMap`, else → `AboutTabClassic`. The `TabShell` header is dropped for the 3D view; a slim overlaid kicker ("05 // ABOUT ME — CLICK AROUND") sits in the top-left corner instead.

## Data

New export `aboutMap` in `src/constants/index.js`:

```js
export const aboutMap = {
  model: "/models/haven-site-c.glb",
  spawn: { position: [x, y, z], lookAt: [x, y, z] },
  eyeHeight: 1.7,            // normalized units
  hotspots: [
    {
      id: "gaming",
      position: [x, y, z],          // beacon location on the map
      cameraView: { pos: [..], lookAt: [..] },  // framed view when opened
      kicker: "// Off-duty loadout",
      title: "GAMING",
      blurb: aboutMe.hobbies[...].blurb,  // reuse existing content
      accent: "red",
    },
    // hoops, anime, creator, music, cats, travel (7 total)
  ],
};
```

Hobby blurbs are referenced from the existing `aboutMe.hobbies` array (single
source of truth — editing a blurb updates both classic and 3D views). Hotspot
coordinates are pure config; moving a beacon or swapping the GLB touches no
component code.

## Interaction Flow

1. Tab opens → loading overlay ("LOADING HAVEN — SITE C") while GLB loads →
   fade in at spawn point.
2. Click/tap floor → camera glides to that point at eye height. Clicks on
   non-floor geometry (walls, crates) are ignored for movement.
3. Drag → look around (yaw unlimited, pitch clamped).
4. Click a beacon → controls lock, camera flies to the hotspot's `cameraView`
   (~1.2 s eased), fact card slides in, hotspot marked found, tracker updates.
5. Close card (X button, Esc, or clicking the map) → card slides out, control
   returns to the player at the current camera position (no fly-back). A click
   that closes the card only closes it — it does not also trigger movement.
6. All 7 found → tracker flashes a small "AREA CLEARED" style flourish (text
   only, no modal).

## Hotspot Placement Workflow

Dev-only helper: when running `import.meta.env.DEV`, holding Alt while clicking
the floor logs the clicked coordinate and current camera position/lookAt to the
console. This is how the 7 hotspot positions and camera views get authored;
values are then pasted into `aboutMap`. No placement UI ships to production.

## Error Handling & Performance

- WebGL unavailable / context creation fails → render `AboutTabClassic`.
- GLB fetch fails → error state in the loading overlay with a "VIEW CLASSIC
  VERSION" button that swaps to `AboutTabClassic`.
- DPR clamped to 1.5; no shadows; no postprocessing. Flat-shaded, untextured
  geometry keeps draw cost low. `useGLTF.preload` fires when the app mounts so
  the model is warm before the tab is opened.
- Canvas unmounts when leaving the tab (existing App.jsx conditional rendering
  already does this); `useGLTF` caches the parsed model so returning is instant.
- Found-hotspot state persists in `sessionStorage` so tab switches don't reset
  progress.

## Testing

- `npm run lint` and `npm run build` pass.
- Manual: walk the map (click-to-move + drag-look), open/close all 7 hotspots,
  tracker counts correctly, Esc closes card, fallback renders when WebGL is
  force-disabled, touch works (tap to move, tap beacon), progress survives
  switching tabs and back.

## Out of Scope

- WASD / pointer-lock movement, minimap, audio, mobile-specific look joystick,
  collision with walls during glides (mitigated by capped glide distance and
  floor-only targets), playing the GLB's embedded animation.
