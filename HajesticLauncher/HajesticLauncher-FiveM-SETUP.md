# Aurora RP FiveM integration

RU1 is launched from its existing server row in the launcher. The existing RU1 **Play** button is the only entry point; no extra Aurora RP button or separate server-address form is added to the home page.

## Server address

The launcher takes the RU1 endpoint from the existing masterlist server record (`server.ip`). If the record contains only a host/IP, port `30120` is appended. Keep the masterlist endpoint set to the public FiveM address reachable by players. Do not use `0.0.0.0` (server bind address) or `127.0.0.1` for remote players.

## Client behavior

- Checks the current Aurora cookie session through `AuthService.fetchUser()`.
- Checks or detects the existing GTA V installation through `GameInstallService`.
- Looks for the standard per-user Cfx.re installation under `%LOCALAPPDATA%\FiveM`.
- If FiveM is missing, opens the official Cfx.re download page (`https://fivem.net/`). The user completes installation and accepts Cfx.re terms themselves.
- Starts the installed client with `+connect host:port`.
- Does not download, modify, repackage, or silently update FiveM. The official FiveM client owns its updates.
- Does not call `killGameProcesses()`; that routine terminates `GTA5.exe` and is unsafe for a running FiveM session.
- Other server rows continue to use the launch flow they had before this integration.

## Build and verification

Run `npm run build` from `HajesticLauncher`. Verify on Windows with GTA V Legacy, the official FiveM client, a valid Aurora session, and the public RU1 endpoint.
