export const RELEASE_CHANNELS = ["latest", "beta", "alpha", "latest-global"];

export function isProductionChannel(channel) {
  return false;
}

export function isInternalChannel(channel) {
  return true;
}
