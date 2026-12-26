# Changelog — Oxlyn Recorder

## 1.0.1 — 2026-08-25

- **Fix: client memory ballooning during capture.** The capture loop no longer runs ahead of the server: every screenshot is acknowledged by the server (`oxlyn_recorder:client:captureDone`) and the client waits for that ack before taking the next one. Previously a fast client (especially at 1440p / 4K, where each PNG frame is 10–25 MB) queued dozens of frames in memory faster than they could be uploaded and processed, driving the game process to 99 % RAM and crashing after ~15 captures.
- New `Customize.MaxPendingUploads` (default `1`) and `Customize.UploadAckTimeout` (default `20000` ms).
- Server payload limit raised to 32 MB; the "payload too large" refusal now reports the size and suggests lowering the game resolution while capturing.
- Recaptures and single captures (`/shotcar`, `/shotprop`) use the same back-pressure.

## 1.0.0 — 2026-08-25 (Appearance System V1)

First release.

- Capture Studio, Wardrobe browser and progress widget restyled to the Oxlyn Appearance look (dark glass, crimson accent, pill actions, no backdrop-filter).
- Defaults tuned for Oxlyn Appearance: 512 px transparent PNG, texture 0, batch 6 / 4000 ms pause / GC every 8 captures (mitigates `ERR_STR_INFO_2`).
- Head-mask scoping fix for accessory shots.
- Resource renamed to `oxlyn_recorder`; all events, convars, exports and NUI URLs use the new name.
- Escrow edition: `Customize.lua`, `server/config_bridge.lua` and docs stay editable.
