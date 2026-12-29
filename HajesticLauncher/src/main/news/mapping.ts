export function toNewsProject(project) {
  return project === "ro" ? "russiaonline" : "majestic";
}

export function toNewsRegion(region) {
  return region === "eu" ? "eu" : "ru";
}
