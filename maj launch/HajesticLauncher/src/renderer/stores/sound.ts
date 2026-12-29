import { defineStore } from "pinia";
import { watch } from "vue";
import { cachedAsset, cdn } from "../utils/cdn";
import { useSettingsStore } from "./settings";

export const SOUNDS = {
  hover: { path: "launcher/hover.ogg", volume: 0.4 },
  click: { path: "launcher/click.ogg", volume: 0.6 },
  tick: { path: "launcher/tick.ogg", volume: 0.5 },
  select: { path: "launcher/select.ogg", volume: 0.5 },
  settings: { path: "launcher/settings.ogg", volume: 0.5 },
  sliderTick: { path: "launcher/sliderTick.ogg", volume: 0.4 },
  modal: { path: "launcher/modal.ogg", volume: 0.6 },
  moveSoft: { path: "launcher/moveSoft.ogg", volume: 0.5 },
  moveSoftBack: { path: "launcher/moveSoftBack.ogg", volume: 0.5 },
  error: { path: "launcher/error.ogg", volume: 0.7 }
};

export const useSoundStore = defineStore("sound", () => {
  const settings = useSettingsStore();
  const cache = /* @__PURE__ */ new Map();
  let ctx = null;
  let masterGain = null;
  function ensureContext() {
    if (typeof AudioContext === "undefined") return null;
    if (ctx && masterGain) return { ctx, masterGain };
    const created = new AudioContext();
    const gain = created.createGain();
    gain.connect(created.destination);
    gain.gain.value = settings.soundMuted ? 0 : settings.soundVolume;
    ctx = created;
    masterGain = gain;
    for (const ev of ["pointerdown", "keydown"]) {
      window.addEventListener(
        ev,
        () => {
          void created.resume();
        },
        { once: true }
      );
    }
    watch(
      () => [settings.soundMuted, settings.soundVolume],
      ([muted, vol]) => {
        gain.gain.value = muted ? 0 : vol;
      }
    );
    return { ctx: created, masterGain: gain };
  }
  async function preload(name) {
    const existing = cache.get(name);
    if (existing && existing !== "error") return;
    const gear = ensureContext();
    if (!gear) return;
    cache.set(name, "loading");
    try {
      const url = cachedAsset(cdn("SOUND", SOUNDS[name].path));
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP ${response.status.toString()}`);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await gear.ctx.decodeAudioData(arrayBuffer);
      cache.set(name, audioBuffer);
    } catch (err) {
      console.warn(`[sound] preload failed for "${name}":`, err);
      cache.set(name, "error");
    }
  }
  function play(name, volumeOverride) {
    if (settings.soundMuted) return;
    const gear = ensureContext();
    if (!gear) return;
    const buffer = cache.get(name);
    if (buffer instanceof AudioBuffer) {
      if (gear.ctx.state === "suspended") void gear.ctx.resume();
      const source = gear.ctx.createBufferSource();
      source.buffer = buffer;
      const localGain = gear.ctx.createGain();
      localGain.gain.value = (volumeOverride ?? 1) * SOUNDS[name].volume;
      source.connect(localGain).connect(gear.masterGain);
      source.start(0);
      return;
    }
    if (buffer === void 0 || buffer === "error") {
      void preload(name).then(() => {
        if (cache.get(name) instanceof AudioBuffer) {
          play(name, volumeOverride);
        }
      });
    }
  }
  return { preload, play };
});
