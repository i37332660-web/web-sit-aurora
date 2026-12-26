# Oxlyn Recorder — Appearance System V1

**The thumbnail studio for Oxlyn Appearance.** Oxlyn Recorder photographs every clothing item, prop, head overlay, vehicle or world object on *your* server — with your custom packs — removes the background server-side and serves the transparent PNGs straight to any NUI through the `cfx-nui` protocol. Oxlyn Appearance picks them up automatically.

Interface restyled to the Oxlyn Appearance look (dark glass, crimson accent).

---

## Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Capturing thumbnails for Oxlyn Appearance](#capturing-thumbnails-for-illenium-appearance)
4. [Commands](#commands)
5. [Camera controls](#camera-controls)
6. [Configuration](#configuration)
7. [Output folder](#output-folder)
8. [Exports](#exports)
9. [Recommended settings](#recommended-settings)
10. [Troubleshooting](#troubleshooting)
11. [Folder layout](#folder-layout)

---

## Requirements

- `screenshot-basic` (bundled with most servers) — or `screencapture` as a drop-in replacement.
- Server artifacts with **yarn** support (6000+ recommended). Node dependencies (`pngjs`) install automatically on first start.
- A player slot on an **empty or quiet server** while capturing (the ped is moved to a private routing bucket, but streaming pressure is real).

---

## Installation

1. Copy `oxlyn_recorder` into `resources/`. Keep the folder name exactly `oxlyn_recorder` (case-sensitive on Linux) — other resources reference it by name.
2. `server.cfg`, in this order:

   ```cfg
   ensure screenshot-basic
   ensure oxlyn_recorder
   ensure illenium-appearance
   ```

3. Start the server once. The first start installs the Node module through the built-in yarn runtime; the UI is pre-built in `resources/build/`.
4. Open `Customize.lua` if you want to change command names, ACE gating, output size / format or batch pacing. The defaults are tuned for Oxlyn Appearance.

---

## Capturing thumbnails for Oxlyn Appearance

Oxlyn Appearance expects:

```
shots/<male|female>/<componentId>/<drawable>.png     clothing
shots/<male|female>/prop_<propId>/<drawable>.png     hats, glasses, ears, watches, bracelets
shots/<male|female>/overlay_<index>/<drawable>.png   optional head overlays
```

i.e. **512 × 512 transparent PNG, texture 0 only** — exactly the defaults (`ScreenshotFormat = 'png'`, `TransparentBg = true`, `CaptureAllTextures = false`).

1. Join with a **male freemode ped**.
2. `/shotmaker` → *Ped* tab → tick **Clothing** and **Accessories** (the *Appearance* tab adds overlays such as beards and eyebrows if you want them) → adjust the camera if you like → **Start**.
3. Wait for the counter to finish. **Space** pauses, **Esc** cancels; progress is kept per file so a cancelled session can be resumed later by re-running only the missing categories.
4. Switch to a **female freemode ped** (`/pedmenu` → Character in Oxlyn Appearance) and run step 2 again.
5. `restart oxlyn_recorder` in the server console — required, FiveM indexes NUI files at resource start.
6. Open the clothing menu: every tile now has a thumbnail. Use `/wardrobe` → *Re-capture* to redo single items (wrong angle, clipping, black frame) without a full run.

Repeat only when you add or replace clothing packs.

---

## Commands

| Command | What it does |
|---|---|
| `/shotmaker` | Open the Capture Studio (categories, camera framing, Start). `Customize.Command` |
| `/wardrobe` | Browse captured thumbnails, apply items to your ped, select and re-capture broken ones. `Customize.MenuCommand` |
| `/shotcar <model>` | Capture a single vehicle by spawn name. |
| `/shotprop <model>` | Capture a single world object by model name. |

### ACE permissions

`Customize.AceRestricted = true` gates the commands **and** the capture events. Then:

```cfg
add_ace group.admin command.shotmaker allow
add_ace group.admin command.wardrobe allow
add_ace group.admin command.shotcar allow
add_ace group.admin command.shotprop allow
add_principal identifier.license:YOUR_LICENSE group.admin
```

`server/config_bridge.lua` exposes `Customize.AceRestricted` and `Customize.Command` to the Node side via convars at startup.

---

## Camera controls

Active during the preview before each session and during single-shot captures.

| Key | Action |
|---|---|
| Left-drag | Rotate around the subject |
| Right-drag | Roll |
| Wheel | Zoom |
| W / S (↑ / ↓) | Camera height |
| Q / E | Field of view |
| R | Reset to the category preset |
| C | Copy the current camera values in Lua format (paste into `Customize.CameraPresets`) |

Click the camera icon next to a category (or *Save Camera Angle*) to reuse that framing for the whole batch.

---

## Configuration

All options live in `Customize.lua` with inline comments. The important ones:

| Setting | Default | Description |
|---|---|---|
| `Customize.Command` / `MenuCommand` | `'shotmaker'` / `'wardrobe'` | Command names. |
| `Customize.AceRestricted` | `false` | Require ACE for commands and capture events. |
| `Customize.RoutingBucket` | `999` | Private bucket used for the studio. |
| `Customize.ScreenshotFormat` | `'png'` | `'png'` \| `'webp'` \| `'jpg'` — keep **png** for Oxlyn Appearance. |
| `Customize.TransparentBg` | `true` | Server-side chroma key removal (PNG only). |
| `Customize.ScreenshotWidth / Height` | `512` | Output size. |
| `Customize.CaptureAllTextures` | `false` | `true` captures every texture as `<drawable>_<texture>.png`. Oxlyn Appearance uses texture 0 only. |
| `Customize.ChromaKeyColor` | `'magenta'` | `'magenta'` cuts cleaner on skin, `'green'` on red / orange clothing. |
| `Customize.BatchSize` | `6` | Captures per batch. Lower = less streaming pressure. |
| `Customize.BatchPauseWait` | `4000` | Pause (ms) between batches so the game can free memory. |
| `Customize.GCInterval` | `8` | Memory clean-up every N captures (prevents `ERR_STR_INFO_2`). |
| `Customize.WaitAfterApply / WaitAfterCapture / TextureLoadWait` | `500 / 300 / 600` | Timing (ms). Raise on slow machines if textures come out low-res. |
| `Customize.LatentRate` | `8000000` | Upload throttle (bytes/s). |
| `Customize.MaxPendingUploads` | `1` | Screenshots in flight before the client waits for the server's ack. `1` keeps memory flat even at 4K; raise to 2–3 only on localhost / LAN. |
| `Customize.UploadAckTimeout` | `20000` | ms to wait for that ack before continuing anyway. |
| `Customize.HeadMask` | 1 sphere | Chroma spheres on `SKEL_Head` that hide the head for accessory / torso shots. |
| `Customize.CameraPresets` | — | Per-category framing. |
| `Customize.Categories` | — | Component / prop / overlay definitions and which ones hide the head. |
| `Customize.Objects` | — | World objects to capture. |

---

## Output folder

```
oxlyn_recorder/shots/
├── male/
│   ├── 11/          Tops        ← 0.png, 1.png, …
│   ├── 4/           Pants
│   ├── prop_0/      Hats
│   └── overlay_1/   Facial hair
├── female/ …
├── vehicles/        adder.png …
└── objects/         prop_bench_01a.png …
```

With `CaptureAllTextures = true` the files are `<drawable>_<texture>.png`; overlays never carry a texture suffix.

The `shots/` folder is created on first capture and is **not** included in the package.

---

## Exports

All exports are synchronous and return `cfx-nui` URLs any NUI can use in `<img src>`:

```lua
exports['oxlyn_recorder']:getPhotoURL('male', 'component', 11, 5, 0)
-- 'https://cfx-nui-oxlyn_recorder/shots/male/11/5_0.png'   (see note below)

exports['oxlyn_recorder']:getPhotoURL('female', 'prop', 0, 12, 0)
exports['oxlyn_recorder']:getPhotoURL('male', 'overlay', 1, 3, 0)
exports['oxlyn_recorder']:getVehiclePhotoURL('adder')
exports['oxlyn_recorder']:getObjectPhotoURL('prop_bench_01a')
exports['oxlyn_recorder']:getShotsBaseURL()      -- 'https://cfx-nui-oxlyn_recorder/shots'
exports['oxlyn_recorder']:getPhotoFormat()       -- 'png'
```

`getPhotoURL` always appends `_<texture>`; with the default `CaptureAllTextures = false` the file on disk is `<drawable>.png`, so build the URL from `getShotsBaseURL()` for texture 0 (this is what Oxlyn Appearance does internally).

---

## Recommended settings

- Capture on an **empty server** with a **vanilla client** (no graphics mods, no reshade): mod packs raise memory pressure and cause `ERR_STR_INFO_2` crashes mid-batch.
- Capture at **1080p** (windowed is fine). The screenshot is taken at your game resolution before the server shrinks it to 512 px — a 4K frame is a 10–25 MB PNG that has to be uploaded and decoded for every single item, so a 4K client is 4× slower and heavier than a 1080p one for identical output.
- Keep `BatchSize 6 / BatchPauseWait 4000 / GCInterval 8` (default). On low-end machines use `4 / 6000 / 6`.
- Keep 512 px PNG — Oxlyn Appearance renders tiles at ~140 px, so larger files only cost bandwidth.
- Capture **male first, then female**, then restart the resource once.
- Large clothing packs (1000+ drawables per slot): capture per category group (Clothing, then Accessories) in separate sessions.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| **Oxlyn Appearance / `/wardrobe` don't show new captures** | `restart oxlyn_recorder`. NUI files are indexed at resource start. Always the first thing to try. |
| Restarted the wrong resource | Restarting `illenium-appearance` does **not** refresh images — it must be `oxlyn_recorder`. |
| Client crashes with `ERR_STR_INFO_2` mid-batch | Streaming memory exhaustion. Lower `BatchSize`, raise `BatchPauseWait`, remove client mods, capture fewer categories per session, then re-run — already captured files are kept. |
| Thumbnails fully black / blank | `screenshot-basic` must start before `oxlyn_recorder`. Watch the console for `[oxlyn_recorder] Saved: …`. |
| Magenta / green halo | Switch `Customize.ChromaKeyColor`. |
| Head clips into hats / hoods / armour | Tune `Customize.HeadMask` (smaller sphere, or add a neck sphere). |
| Textures look low-res in the shots | Raise `TextureLoadWait` to 900–1200 ms. |
| Captures stall | Lower resolution to 256 or raise `LatentRate`. |
| Game process climbs to 99 % RAM after ~15 captures, PC freezes, `Saved:` lines lag far behind the counter | Fixed in 1.0.1 — the client now waits for the server's ack per frame (`Customize.MaxPendingUploads = 1`). If you still see it: play at 1080p while capturing, keep `MaxPendingUploads = 1`, and check the server console for `payload too large`. |
| Wardrobe empty | Nothing captured yet — run `/shotmaker`, then restart the resource. |
| Single capture fails for a model | Wrong spawn name — `/shotcar adder`, `/shotprop prop_bench_01a`. |

---

## Folder layout

```
oxlyn_recorder/
├── Customize.lua              all configuration (editable)
├── fxmanifest.lua
├── package.json               Node dependency (pngjs)
├── client/client.lua          capture engine, studio camera, NUI callbacks, exports  (protected)
├── server/server.js           chroma key, resize, file writer                        (protected)
├── server/config_bridge.lua   Customize → convars bridge (editable)
├── resources/build/           compiled UI                                             (protected)
└── shots/                     generated thumbnails (created on first capture)
```

© Oxlyn. All rights reserved.
