# Oxlyn Appearance — Appearance System V1

**A premium character creator and clothing menu for FiveM.** Dark glass interface with a crimson accent, a category browser with real clothing thumbnails, an interactive studio camera, an in-game Theme Studio for admins, a wardrobe with outfit codes and Look DNA, photo mode, and five UI languages — on top of a rock-solid ESX Legacy core (QBCore / QBox bridges included).

Part of **Appearance System V1** together with **Oxlyn Recorder** (`oxlyn_recorder`), the studio that renders the clothing thumbnails the menu displays.

---

## Contents

1. [Requirements](#requirements)
2. [Installation](#installation)
3. [Quick start](#quick-start)
4. [Clothing thumbnails (Oxlyn Recorder)](#clothing-thumbnails-oxlyn-recorder)
5. [Features](#features)
6. [Controls & hotkeys](#controls--hotkeys)
7. [Theme Studio](#theme-studio)
8. [Commands](#commands)
9. [Configuration](#configuration)
10. [Exports & events](#exports--events)
11. [Languages](#languages)
12. [Recommended settings](#recommended-settings)
13. [Troubleshooting](#troubleshooting)
14. [Editions](#editions)
15. [Folder layout](#folder-layout)

---

## Requirements

| Dependency | Notes |
|---|---|
| [ox_lib](https://github.com/overextended/ox_lib) | Required (callbacks, commands, notifications, radial). |
| [oxmysql](https://github.com/overextended/oxmysql) | Required (MySQL / MariaDB). |
| ESX Legacy | Primary framework. QBCore and QBox bridges are bundled and auto-detected. |
| `screenshot-basic` | Optional — needed by Photo Mode (ships with most servers). |
| `oxlyn_recorder` | Optional but strongly recommended — renders the clothing thumbnails shown in the menu. |
| Game build | `sv_enforceGameBuild 2802` or newer recommended (3258 tested). |

Server artifacts **6000+** and `lua54` are required.

---

## Installation

1. Copy the `illenium-appearance` folder into your `resources/` directory (the folder name **must** stay `illenium-appearance`).
2. Import every file in `sql/` into your database:
   - `playerskins.sql`
   - `player_outfits.sql`
   - `player_outfit_codes.sql`
   - `management_outfits.sql`
   - `appearance_ui_themes.sql` (Theme Studio storage)

   The `playerskins` / `player_outfits` layout is the widely used *fivem-appearance* layout. If your server already has those tables, keep them — only `appearance_ui_themes.sql` is new. `/migrateskins` converts old `skinchanger`-style skins.
3. Remove any other appearance / skin-changer / clothing-menu resource so nothing fights over the ped.
4. Add to `server.cfg`, **in this order**:

   ```cfg
   ensure ox_lib
   ensure oxmysql
   ensure screenshot-basic      # optional, Photo Mode
   ensure oxlyn_recorder        # optional, clothing thumbnails
   ensure illenium-appearance
   ```

5. (Optional) Set the Lua locale:

   ```cfg
   setr illenium-appearance:locale "en"    # en, pt-BR, es-ES, fr, de, it, nl, cs, ...
   ```

6. Open `shared/config.lua` and review the sections you care about (costs, stores, blips, target, the **Oxlyn v2 options** block at the very end).
7. Start the server. On the first start the theme table is checked and the default theme (Redline) is applied.

---

## Quick start

- Walk into any clothing store / barber / tattoo shop marker (or use the target) to open the menu.
- Admins: `/pedmenu` opens the full editor anywhere; `/appearancetheme` opens the Theme Studio.
- Press **ESC** or the close button to leave; the menu asks before discarding unsaved changes.

---

## Clothing thumbnails (Oxlyn Recorder)

The menu shows a real image of every top, pant, shoe, hat, glasses, mask, bag, chain, watch, bracelet… as long as the images exist. They are rendered **once, on your server, with your clothing packs** by Oxlyn Recorder — so custom clothing gets thumbnails too.

The menu loads images from:

```
https://cfx-nui-oxlyn_recorder/shots/<gender>/<slot>/<drawable>.png

gender : male | female
slot   : component id  (1 mask, 3 arms, 4 legs, 5 bag, 6 shoes, 7 chain, 8 shirt, 9 armor, 10 decals, 11 jacket)
         prop_<id>     (prop_0 hats, prop_1 glasses, prop_2 ears, prop_6 watches, prop_7 bracelets)
drawable : drawable index (texture 0)
```

### Step by step

1. Install `oxlyn_recorder` (see its README) and make sure `ensure oxlyn_recorder` sits **before** `ensure illenium-appearance` in `server.cfg`.
2. Join the server with a **male freemode ped** (`mp_m_freemode_01`) — use `/pedmenu` → Character to switch if needed.
3. Type `/shotmaker`. In the Capture Studio tick **Clothing** and **Accessories** (the Ped tab), optionally **Appearance** overlays, then press **Start**. Your ped is moved to a hidden studio and every drawable is photographed. Leave the client alone until the counter finishes (a full male set is ~15–30 min depending on your packs).
4. Switch to a **female freemode ped** (`mp_f_freemode_01`) and repeat step 3.
5. Type `restart oxlyn_recorder` in the server console (or `refresh; ensure oxlyn_recorder`). **This step is mandatory** — FiveM indexes NUI files when the resource starts, so freshly written PNGs are only served after a restart.
6. Open the clothing menu — every category now shows images. Tiles without a capture show a neutral placeholder; use `/wardrobe` → *Re-capture* to fix individual shots.

Nothing needs to be configured on the appearance side: if `oxlyn_recorder` is not installed the menu simply falls back to placeholders. See `THUMBNAILS-SETUP.md` in the package root for the extended guide (performance tuning, crashes, custom packs).

---

## Features

**Interface**
- Dark glass UI with a crimson accent, hand-drawn icon set, subtle sound design and micro-animations; scaled to fit any resolution (`SCALE` in the UI build).
- Category browser: showcase cards with artwork for every clothing slot, a library grid with thumbnails, texture pager, filters and a floating dock to hop between categories.
- Universal search overlay across every section.
- Undo / redo history for every change, "preview original" toggle, per-gender favourites and recents.
- Smooth wheel scrolling, loading shimmer on every tile, no layout jumps.

**Character**
- Character tab (freemode male / female by default — `Config.OnlyFreemodePeds`; the full ped list otherwise).
- Inheritance v3: mother / father blend with a mix orb, shape / skin percentage chips and a resemblance track.
- Face features with value chips, skin overlays (complexion, blemishes, ageing, sun damage, moles, freckles, chest hair…), eye colour with iris shortcuts.
- Hair with colour and highlight swatches, fade option, makeup / blush / lipstick with true colour swatches.
- Tattoos with live preview on the ped before purchase (`Config.ChargePerTattoo` supported).

**Clothing & accessories**
- All components and props, textures, "none" tiles, per-slot zoom for hats / glasses / ears.
- Random outfit button with hair-safety guard, reset to original.
- Blacklists by ACE / job / gang (`shared/blacklist.lua`), disabled components and props.

**Camera**
- Persistent studio camera that tweens between views (default, face, head, body, legs, feet) with per-view FOV.
- Interactive: drag or **A / D** to orbit, mouse wheel to zoom, vertical drag for height, **R** to reset. The ped never rotates — the camera does.
- Depth of field behind the character (`Config.CameraDof`, `Config.CameraDofStrength`), turntable, poses and studio lighting in Photo Mode.

**Wardrobe**
- Outfits tab inside the menu: save, apply, rename, delete; outfit codes to share looks; Look DNA import / export with server-side validation.
- Classic outfit rooms, job / gang outfits, boss-managed outfits, `/reloadskin`, `/clearstuckprops`.

**Photo Mode**
- Poses, lighting rigs, orbit camera, hide UI, and one-click upload to a Discord webhook (`Config.PhotoWebhook`, server-side only, rate-limited).

**Theme Studio (admins)**
- 8 built-in presets (Redline crimson is the default) plus unlimited custom themes stored in the database.
- Edit colours, glow, radius and glass opacity live; apply a theme server-wide instantly (every client updates without reconnecting).

**Security**
- All prices, ownership checks, tattoo costs and outfit-code generation are enforced server-side. Photo uploads are proxied by the server; the webhook is never exposed to clients.

---

## Controls & hotkeys

| Input | Action |
|---|---|
| Left-drag on the character / **A** / **D** | Orbit the camera around the ped |
| Mouse wheel over the character | Zoom (45 % – 230 %) |
| Vertical drag | Camera height |
| **R** | Reset camera for the current view |
| **ESC** | Close (asks to confirm unsaved changes) |
| Search bar | Instant filter across the active section |

Hotkeys are ignored while typing in a text field.

---

## Theme Studio

Run `/appearancetheme` (name set by `Config.ThemeCommand`, restricted to `Config.PedMenuGroup`). The studio opens next to the live menu so every change previews instantly:

1. Pick a preset or an existing custom theme.
2. Adjust tokens grouped by *Accent*, *Surfaces*, *Text*, *Effects* (glow strength, corner radius, glass opacity).
3. **Save** stores it in `appearance_ui_themes`; **Apply** makes it the active theme for the whole server; **Delete** removes a custom theme.

The active theme is sent to every client on connect and re-broadcast on apply.

---

## Commands

| Command | Who | Description |
|---|---|---|
| `/pedmenu` | `Config.PedMenuGroup` | Open the full editor anywhere (`Config.EnablePedMenu`). |
| `/appearancetheme` | `Config.PedMenuGroup` | Open the Theme Studio. |
| `/reloadskin` | Everyone (cooldown) | Re-apply your saved skin. |
| `/clearstuckprops` | Everyone | Remove stuck props. |
| `/joboutfits`, `/gangoutfits` | Everyone | Open job / gang outfits (`Config.EnableJobOutfitsCommand`). |
| `/bossmanagedoutfits` | Bosses | Manage job / gang outfits (`Config.BossManagedOutfits`). |
| `/migrateskins` | `group.admin` | Migrate legacy skinchanger skins. |

---

## Configuration

Everything lives in `shared/config.lua`. The classic sections (costs, stores, blips, target zones, clothing rooms, outfit rooms, job outfits, initial clothes, blacklist, disabled components) are documented inline. Key options:

| Option | Default | Description |
|---|---|---|
| `Config.ClothingCost / BarberCost / TattooCost / SurgeonCost` | `100` | Prices per shop type. |
| `Config.ChargePerTattoo` | `true` | Charge per tattoo instead of a flat fee. |
| `Config.UseTarget` | `false` | Use ox_target / qb-target instead of markers. |
| `Config.UseRadialMenu` / `Config.UseOxRadial` | `false` | Radial menu integration. |
| `Config.EnablePedMenu` / `Config.PedMenuGroup` | `true` / `"group.admin"` | Admin editor + Theme Studio access. |
| `Config.GenderBasedOnPed` | `true` | Gender derives from the ped model. |
| `Config.PersistUniforms` | `false` | Keep job outfits across reconnects. |
| `Config.HideRadar` | `false` | Hide the minimap while the menu is open. |
| `Config.InvincibleDuringCustomization` | `true` | God-mode while editing. |
| `Config.AutomaticFade` | `false` | Auto hair fade. |
| `Config.DisableComponents` / `Config.DisableProps` | — | Hide slots globally. |

**Oxlyn v2 options (end of the file):**

| Option | Default | Description |
|---|---|---|
| `Config.ThemeCommand` | `"appearancetheme"` | Admin command that opens the Theme Studio. |
| `Config.OnlyFreemodePeds` | `true` | Character tab shows only `mp_m/f_freemode_01`. `false` = full `Config.Peds` list. |
| `Config.EnablePhotoMode` | `true` | Photo Mode button inside the editor. |
| `Config.EnableOutfitsTab` | `true` | Wardrobe tab (outfits, codes, Look DNA). |
| `Config.PhotoWebhook` | `""` | Discord webhook for Photo Mode uploads (server-side only). Empty = uploads disabled. |
| `Config.CameraDof` | `true` | Cinematic blur behind the ped. |
| `Config.CameraDofStrength` | `0.35` | `0.0` (off) … `1.0` (heavy). |

The default theme values live in `shared/theme.lua`; the camera views, poses and light rigs in `game/constants.lua`.

---

## Exports & events

Client exports (same signatures as the common *fivem-appearance* API, so existing scripts keep working):

```lua
exports['illenium-appearance']:startPlayerCustomization(function(appearance) ... end, config)
exports['illenium-appearance']:getPedAppearance(ped)
exports['illenium-appearance']:setPlayerAppearance(appearance)
exports['illenium-appearance']:setPedAppearance(ped, appearance)
exports['illenium-appearance']:setPedComponent(ped, component)
exports['illenium-appearance']:setPedProps(ped, props)
exports['illenium-appearance']:setPedHair(ped, hair, tattoos)
exports['illenium-appearance']:setPedTattoos(ped, tattoos)
-- plus getPedModel, getPedComponents, getPedProps, getPedHeadBlend, getPedFaceFeatures,
-- getPedHeadOverlays, getPedHair, setPlayerModel, setPedHeadBlend, setPedFaceFeatures,
-- setPedHeadOverlays, setPedEyeColor, setPedComponents, setPedProp
```

Useful events:

```lua
-- client
TriggerEvent("illenium-appearance:client:openClothingShop")
TriggerEvent("illenium-appearance:client:openOutfitMenu")
TriggerEvent("illenium-appearance:client:reloadSkin")
TriggerEvent("illenium-appearance:client:themeUpdated", theme)   -- broadcast by the server on apply

-- server
TriggerEvent("illenium-appearance:server:saveAppearance", appearance)
```

All internal event and callback names are prefixed `illenium-appearance:`.

---

## Languages

- **UI (NUI):** English, Português, Español, Français, Deutsch — picked automatically from the Lua locale, editable in `web/src/state/locales.tsx` (open-source edition).
- **Lua (notifications, menus, commands):** `locales/*.lua` — 15 languages. Select with `setr illenium-appearance:locale "xx"`.

---

## Recommended settings

- Keep `Config.CameraDof = true` with `CameraDofStrength` between `0.25` and `0.45` — higher values blur the character's edges on 1080p.
- Leave `Config.OnlyFreemodePeds = true` on RP servers; enable the full ped list only for admin / event servers.
- Set a private `Config.PhotoWebhook` channel with a bot role that can post files; the server rate-limits uploads to one per 5 s per player.
- Use `Config.UseTarget = true` with ox_target for the cleanest shop interaction.
- Run Oxlyn Recorder captures **once per clothing update**, on an empty server, then restart it.

---

## Troubleshooting

| Symptom | Fix |
|---|---|
| Menu opens but clothing tiles are grey placeholders | `oxlyn_recorder` is not running, has no captures yet, or was not **restarted after capturing**. Run `restart oxlyn_recorder`. Also confirm it is started *before* `illenium-appearance`. |
| Thumbnails exist for men but not for women | Captures are per gender — repeat `/shotmaker` with a female ped. |
| `No such export …` or the menu never opens | `ox_lib` / `oxmysql` missing or started after the resource. Check the ensure order. |
| Prices not charged / "payment declined" | Framework money functions could not be resolved — check the framework bridge in `server/framework/` matches your core and that `ESX`/`QBCore` exports exist. |
| Theme Studio command does nothing | Player lacks `Config.PedMenuGroup` ACE (`add_ace group.admin command.appearancetheme allow`). |
| Photo upload fails | `Config.PhotoWebhook` empty / invalid, or `screenshot-basic` missing. Check the server console for `[photo]` lines. |
| Text looks blurry after switching themes | Update to this build — theme colours are delivered as CSS variables (no re-render). |
| Head / face camera too close or too far | Tune `CAMERAS` in `game/constants.lua` (`camOffset`, `lookAt`, `fov`). |
| "FiveM (bXXXX) (Beta)" watermark | That is the client build flag from `sv_enforceGameBuild` — not caused by the resource. |

---

## Editions

- **Escrow edition** — every Lua, SQL and locale file is open and editable. Only the compiled web UI (`web/dist`) is protected by FiveM Asset Escrow. Theme colours are still fully customisable in-game through the Theme Studio.
- **Open-source edition** — everything above **plus** the complete React / TypeScript UI source in `web/src` with the build chain (`bun install && bun run build`).

See `EDITIONS.md` in the package root.

---

## Folder layout

```
illenium-appearance/
├── fxmanifest.lua
├── shared/            config.lua (all options), theme.lua (default theme), peds, tattoos, blacklist
├── game/              constants (cameras, poses, lights), customization, nui callbacks, util
├── client/            client.lua, theme.lua, outfits, zones, blips, target, radial, management
├── server/            server.lua (callbacks, theme, wardrobe, photo), database/, framework/
├── locales/           15 Lua locales
├── sql/               5 SQL files
├── web/dist/          compiled UI (protected in the escrow edition)
└── web/src/           UI source (open-source edition only)
```

© Oxlyn. All rights reserved. Support: your Oxlyn purchase portal / Discord.
