import { z } from "zod";
import { STORAGE_CHANNELS } from "../ipc/channels";
import { defineInvoke } from "../ipc/contract";

export const StorageContract = {
  getPref: defineInvoke({
    channel: STORAGE_CHANNELS.getPref,
    input: z.object({ key: z.string(), defaultValue: z.unknown() }),
    output: z.unknown()
  }),
  setPref: defineInvoke({
    channel: STORAGE_CHANNELS.setPref,
    input: z.object({ key: z.string(), value: z.unknown() }),
    output: z.void()
  }),
  hasPref: defineInvoke({
    channel: STORAGE_CHANNELS.hasPref,
    input: z.object({ key: z.string() }),
    output: z.boolean()
  }),
  deletePref: defineInvoke({
    channel: STORAGE_CHANNELS.deletePref,
    input: z.object({ key: z.string() }),
    output: z.void()
  })
};
