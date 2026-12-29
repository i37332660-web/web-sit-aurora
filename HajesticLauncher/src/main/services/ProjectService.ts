import { isProject } from "../../shared/project";

const STORAGE_KEY = "selectedProject";

export class ProjectService {
  constructor(deps) {
    this.deps = deps;
    const stored = deps.prefs.get(STORAGE_KEY, null);
    this.current = isProject(stored) ? stored : null;
    if (stored !== null && this.current === null) {
      deps.prefs.delete(STORAGE_KEY);
      deps.logger.warn("dropping unknown project from prefs", { value: stored });
    }
    if (this.current !== null && this.clampForChannel(this.current) !== this.current) {
      this.current = "majestic";
      deps.prefs.set(STORAGE_KEY, this.current);
      deps.logger.warn("clamped persisted project for production channel", {
        channel: deps.releaseChannel
      });
    }
  }
  deps;
  current;
  listeners = /* @__PURE__ */ new Set();
  get() {
    return this.current === null ? null : this.clampForChannel(this.current);
  }
  set(project) {
    const effective = this.clampForChannel(project);
    if (this.current === effective) return effective;
    this.current = effective;
    this.deps.prefs.set(STORAGE_KEY, effective);
    this.deps.logger.info("project changed", { project: effective });
    for (const listener of this.listeners) {
      try {
        listener(this.current);
      } catch (cause) {
        this.deps.logger.error("project listener threw", { cause: messageOf(cause) });
      }
    }
    return effective;
  }
  clampForChannel(project) {
    return project;
  }
  onChange(cb) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }
}

function messageOf(cause) {
  if (cause instanceof Error) return cause.message;
  return String(cause);
}
