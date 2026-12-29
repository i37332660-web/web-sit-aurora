import { ProjectContract } from "../../shared/api/project";
import { emitEventToAll, registerInvoke } from "./bus";

export function registerProjectHandlers(container, opts = {}) {
  const project = container.resolve("projectService");
  const masterlist = container.resolve("masterlistService");
  const region = container.resolve("regionService");
  registerInvoke(ProjectContract.get, () => project.get(), opts);
  registerInvoke(
    ProjectContract.set,
    ({ project: next }) => project.set(next === "ro" && region.get() === "eu" ? "majestic" : next),
    opts
  );
  if (region.get() === "eu" && project.get() === "ro") {
    project.set("majestic");
  }
  region.onChange((current) => {
    if (current === "eu" && project.get() === "ro") {
      project.set("majestic");
    }
  });
  project.onChange((current) => {
    emitEventToAll(ProjectContract.onChange, current);
    region.reclamp();
    if (current !== null) {
      masterlist.invalidate();
    }
  });
}
