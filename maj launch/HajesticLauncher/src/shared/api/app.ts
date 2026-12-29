import { z } from "zod";
import { RELEASE_CHANNELS } from "../env/releaseChannel";
import { APP_CHANNELS } from "../ipc/channels";
import { defineInvoke } from "../ipc/contract";

export const AppContract = {
  getVersion: defineInvoke({
    channel: APP_CHANNELS.getVersion,
    input: z.void(),
    output: z.string()
  }),
  getReleaseChannel: defineInvoke({
    channel: APP_CHANNELS.getReleaseChannel,
    input: z.void(),
    output: z.enum(RELEASE_CHANNELS)
  }),
  quit: defineInvoke({
    channel: APP_CHANNELS.quit,
    input: z.void(),
    output: z.void()
  }),
  minimize: defineInvoke({
    channel: APP_CHANNELS.minimize,
    input: z.void(),
    output: z.void()
  }),
  maximize: defineInvoke({
    channel: APP_CHANNELS.maximize,
    input: z.void(),
    output: z.object({ maximized: z.boolean() })
  }),
  isMaximized: defineInvoke({
    channel: APP_CHANNELS.isMaximized,
    input: z.void(),
    output: z.boolean()
  })
};
