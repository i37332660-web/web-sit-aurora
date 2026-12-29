import { z } from "zod";

export const PROJECTS = ["majestic", "ro"];

export const ProjectSchema = z.enum(PROJECTS);

export const isProject = (value) => {
  return typeof value === "string" && PROJECTS.includes(value);
};
