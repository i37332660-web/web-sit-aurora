import { z } from "zod";
import { FIVEM_CHANNELS } from "../ipc/channels";
import { defineInvoke } from "../ipc/contract";

export const FiveMStatusSchema = z.object({
  authenticated: z.boolean(),
  gtaInstalled: z.boolean(),
  fivemInstalled: z.boolean(),
  serverConfigured: z.boolean(),
  serverAddress: z.string()
});

export const FiveMLaunchResultSchema = z.object({
  status: z.enum([
    "launched",
    "install-required",
    "needs-auth",
    "needs-gta",
    "server-not-configured",
    "busy",
    "unsupported-platform",
    "failed"
  ])
});

export const FiveMContract = {
  getStatus: defineInvoke({
    channel: FIVEM_CHANNELS.getStatus,
    input: z.void(),
    output: FiveMStatusSchema
  }),
  setServerAddress: defineInvoke({
    channel: FIVEM_CHANNELS.setServerAddress,
    input: z.object({ address: z.string().min(3).max(255) }),
    output: z.object({ ok: z.boolean(), message: z.string() })
  }),
  launch: defineInvoke({
    channel: FIVEM_CHANNELS.launch,
    input: z.void(),
    output: FiveMLaunchResultSchema
  })
};
