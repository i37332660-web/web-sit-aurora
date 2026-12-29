import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const MODS_BIN_KEY = "MajesticMods2026_datacryptkey";

const MODS_BIN_FILE = "mods.bin";

function xorModsBin(buf) {
  const out = Buffer.alloc(buf.length);
  for (const [i, byte] of buf.entries()) {
    out[i] = byte ^ MODS_BIN_KEY.charCodeAt(i % MODS_BIN_KEY.length);
  }
  return out;
}

function buildModsBinJson(installed) {
  return JSON.stringify({
    installed: installed.map((m) => ({
      name: m.filename.split(".")[0] ?? m.filename,
      hash: m.hash,
      size: m.size,
      path: `resources/${m.filename}`
    }))
  });
}

export async function writeModsBin(modsFolder, installed) {
  const json = buildModsBinJson(installed);
  const encrypted = xorModsBin(Buffer.from(json, "utf8"));
  await writeFile(join(modsFolder, MODS_BIN_FILE), encrypted);
}
