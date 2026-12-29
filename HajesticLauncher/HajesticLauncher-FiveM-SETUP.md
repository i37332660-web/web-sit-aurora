# Aurora RP FiveM integration

This branch adds a separate FiveM launch path to HajesticLauncher. It does not reuse the Majestic patcher, manifest downloads, server-connect service, or process-kill routines.

## Server address required

Use the Aurora FiveM endpoint in `host:port` format (normally port `30120`). The launcher currently allows the endpoint to be entered once in the Aurora RP block and saves it in that player's local preferences. `AURORA_FIVEM_SERVER` is an optional runtime environment override for development/testing; it is not embedded into the packaged executable by the build. For a frictionless public release, set the known public endpoint as the app's default before distributing the installer.

Do not use `0.0.0.0`: that is a server bind address, not a client destination. Do not ship `127.0.0.1` to remote players; it points to each player's own PC.

## Client behavior

- Checks the current Aurora cookie session through `AuthService.fetchUser()`.
- Checks or detects the existing GTA V installation through `GameInstallService`.
- Looks for the standard per-user Cfx.re installation under `%LOCALAPPDATA%\FiveM`.
- If FiveM is missing, opens the official Cfx.re download page (`https://fivem.net/`). The user completes installation and accepts Cfx.re terms themselves.
- Starts the installed client with `+connect host:port`.
- Does not download, modify, repackage, or silently update FiveM. The official FiveM client owns its updates.
- Does not call `killGameProcesses()`; that routine terminates `GTA5.exe` and is unsafe for a running FiveM session.

## Build and verification

Run `npm run build` and `npm run typecheck` from `HajesticLauncher`. This GitHub change cannot verify the local GTA/FiveM installation or public network reachability of the Aurora server.
