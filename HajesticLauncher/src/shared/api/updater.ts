import { z } from "zod";
import { UPDATER_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const updateStateSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("idle") }),
  z.object({ kind: z.literal("checking") }),
  z.object({ kind: z.literal("available"), version: z.string() }),
  z.object({ kind: z.literal("not-available") }),
  z.object({
    kind: z.literal("downloading"),
    percent: z.number(),
    bytesPerSecond: z.number(),
    transferred: z.number(),
    total: z.number()
  }),
  z.object({ kind: z.literal("downloaded"), version: z.string() }),
  z.object({ kind: z.literal("error"), message: z.string(), code: z.string() })
]);

export const UpdaterContract = {
  getState: defineInvoke({
    channel: UPDATER_CHANNELS.getState,
    input: z.void(),
    output: updateStateSchema
  }),
  checkNow: defineInvoke({
    channel: UPDATER_CHANNELS.checkNow,
    input: z.void(),
    output: z.void()
  }),
  startInstall: defineInvoke({
    channel: UPDATER_CHANNELS.startInstall,
    input: z.void(),
    output: z.void()
  }),
  onState: defineEvent({
    channel: UPDATER_CHANNELS.onState,
    payload: updateStateSchema
  })
};
