import { z } from "zod";
import { DEVELOPER_CHANNELS } from "../ipc/channels";
import { defineInvoke } from "../ipc/contract";

export const developerFlagsSchema = z.object({
  branch: z.string(),
  cdnToken: z.string(),
  debug: z.boolean(),
  skipBranchCheck: z.boolean(),
  skipServerResourcesCheck: z.boolean(),
  modalsPanel: z.boolean()
});

export const DeveloperContract = {
  /** Текущие применённые флаги (на прод-каналах — дефолты). */
  getFlags: defineInvoke({
    channel: DEVELOPER_CHANNELS.getFlags,
    input: z.void(),
    output: developerFlagsSchema
  }),
  /** Сохраняет один флаг (на проде игнорируется); возвращает обновлённый набор. */
  setFlag: defineInvoke({
    channel: DEVELOPER_CHANNELS.setFlag,
    input: z.object({
      key: z.enum([
        "branch",
        "cdnToken",
        "debug",
        "skipBranchCheck",
        "skipServerResourcesCheck",
        "modalsPanel"
      ]),
      value: z.union([z.string(), z.boolean()])
    }),
    output: developerFlagsSchema
  })
};
