import { z } from "zod";
import { isProductionChannel } from "./releaseChannel";

export const REGION_VALUES = ["ru", "eu", "test"];

export const RegionSchema = z.enum(REGION_VALUES);

export function defaultRegion(channel) {
  return "ru";
}

export function allowedRegions(channel) {
  return isProductionChannel(channel) ? REGION_VALUES.filter((r) => r !== "test") : REGION_VALUES;
}

export function allowedRegionsByProject(channel, project) {
  const base = allowedRegions(channel);
  return project === "ro" ? base.filter((r) => r !== "eu") : base;
}
