import { app } from "electron";
import { RELEASE_CHANNELS } from "../../shared/env/releaseChannel";

function optionalEnvString(raw) {
  return typeof raw === "string" && raw.length > 0 ? raw : void 0;
}

function parseChannel(raw) {
  return RELEASE_CHANNELS.find((c) => c === raw) ?? "alpha";
}

function parseNodeEnv(raw) {
  return raw === "production" || raw === "test" ? raw : "development";
}

function captchaKeysFromEnv() {
  return {
    latest: {
      turnstile: "0x4AAAAAAAN3Dztd4-jcjY4S",
      smartcaptcha: "ysc1_PtNNTzjplE4Xl6l88NVEM1zm13moS5XSV5czY1F30047e7ec"
    },
    alpha: {
      turnstile: "1x00000000000000000000AA",
      smartcaptcha: "ysc1_T2e6vAOBLYZX7VzPgwyeWBJYbr0hQzc0E0W1JPCF8dc99cb8"
    }
  };
}

export function parseEnv() {
  const isPackaged = app.isPackaged;
  // Packaged builds check for updates. Unpackaged runs opt in to the simulator.
  // Set MAJESTIC_SHOW_UPDATER=1 to preview the updater UI in development.
  const showUpdater = process.env.MAJESTIC_SKIP_UPDATER !== "1" && (isPackaged || process.env.MAJESTIC_SHOW_UPDATER === "1");
  const releaseChannel = parseChannel("latest");
  return {
    isPackaged,
    isDevelopment: !isPackaged,
    nodeEnv: parseNodeEnv(process.env.NODE_ENV),
    releaseChannel,
    rendererDevServerUrl: process.env.ELECTRON_RENDERER_URL,
    showUpdater,
    captchaKeys: captchaKeysFromEnv(),
    sentryDsn: optionalEnvString(void 0),
    sentryGameDsn: optionalEnvString("https://7639a1a9c1ad152fedfd23d2350140d7@sentry-majestic.com/9")
  };
}
