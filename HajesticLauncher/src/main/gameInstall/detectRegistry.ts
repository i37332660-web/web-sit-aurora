const GTA_REGISTRY_PROBES = [
  // ── Steam (реестр-фоллбэк к vdf-детекту) ──
  {
    rootKey: "HKLM\\SOFTWARE\\WOW6432Node\\Rockstar Games\\GTAV",
    valueName: "InstallFolderSteam",
    source: "steam"
  },
  {
    rootKey: "HKLM\\SOFTWARE\\WOW6432Node\\Rockstar Games\\Grand Theft Auto V",
    valueName: "InstallFolderSteam",
    source: "steam"
  },
  {
    rootKey: "HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\Steam App 271590",
    valueName: "InstallLocation",
    source: "steam"
  },
  {
    rootKey: "HKLM\\SOFTWARE\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\Steam App 271590",
    valueName: "InstallLocation",
    source: "steam"
  },
  // ── Rockstar Games Launcher ──
  {
    rootKey: "HKLM\\SOFTWARE\\WOW6432Node\\Rockstar Games\\Grand Theft Auto V",
    valueName: "InstallFolder",
    source: "rockstar"
  },
  {
    rootKey: "HKLM\\SOFTWARE\\Rockstar Games\\Grand Theft Auto V",
    valueName: "InstallFolder",
    source: "rockstar"
  },
  // ── Epic Games ──
  {
    rootKey: "HKLM\\SOFTWARE\\WOW6432Node\\Rockstar Games\\Grand Theft Auto V",
    valueName: "InstallFolderEpic",
    source: "epic"
  },
  {
    rootKey: "HKLM\\SOFTWARE\\Rockstar Games\\Grand Theft Auto V",
    valueName: "InstallFolderEpic",
    source: "epic"
  }
];

function stripGtaPathSuffix(raw) {
  return raw.trim().replace(/[\\/]?GTA5\.exe$/i, "").replace(/[\\/]GTAV$/i, "").trim();
}

export async function detectRegistryInstall(read, validate, logger) {
  for (const probe of GTA_REGISTRY_PROBES) {
    const raw = await read(probe.rootKey, probe.valueName);
    if (raw === null) continue;
    const path = stripGtaPathSuffix(raw);
    if (path.length === 0) continue;
    const valid = await validate(path);
    if (valid.ok) {
      logger.info("game install: registry probe matched", {
        source: probe.source,
        valueName: probe.valueName
      });
      return { source: probe.source, path };
    }
    logger.debug("game install: registry path failed validation, skipping", {
      valueName: probe.valueName,
      reason: valid.reason
    });
  }
  return null;
}
