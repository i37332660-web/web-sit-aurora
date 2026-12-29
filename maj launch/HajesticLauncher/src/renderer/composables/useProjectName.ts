import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useProjectStore } from "../stores/project";

export function useProjectName() {
  const project = useProjectStore();
  const { t } = useI18n();
  return computed(() => t(`common.projectNames.${project.current ?? "majestic"}`));
}
