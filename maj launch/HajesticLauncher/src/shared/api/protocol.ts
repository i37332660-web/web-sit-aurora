import { z } from "zod";
import { PROTOCOL_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";

export const ServerIdSchema = z.string().regex(/^[A-Za-z0-9_-]{1,64}$/);

export const ProtocolContract = {
  consumePendingJoin: defineInvoke({
    channel: PROTOCOL_CHANNELS.consumePendingJoin,
    input: z.void(),
    output: ServerIdSchema.nullable()
  }),
  onJoin: defineEvent({
    channel: PROTOCOL_CHANNELS.onJoin,
    payload: z.object({ serverId: ServerIdSchema })
  })
};
