import { z } from "zod";
import { PROJECT_CHANNELS } from "../ipc/channels";
import { defineEvent, defineInvoke } from "../ipc/contract";
import { ProjectSchema } from "../project";

export const ProjectOrNullSchema = ProjectSchema.nullable();

export const ProjectContract = {
  get: defineInvoke({
    channel: PROJECT_CHANNELS.get,
    input: z.void(),
    output: ProjectOrNullSchema
  }),
  /**
   * Установка проекта коммитит выбор в prefs-хранилище И триггерит
   * refetch masterlist'а с новым query `?project=<id>`. Возвращает
   * эффективный проект — clamping'а сейчас нет, но возврат значения
   * заранее совместим с будущей валидацией.
   */
  set: defineInvoke({
    channel: PROJECT_CHANNELS.set,
    input: z.object({ project: ProjectSchema }),
    output: ProjectSchema
  }),
  /** Бродкаст на каждую смену, включая bootstrap-эмиссию «null → восстановленный». */
  onChange: defineEvent({
    channel: PROJECT_CHANNELS.onChange,
    payload: ProjectOrNullSchema
  })
};
