import { readRegSz, writeRegSz } from "../platform/winRegistry";

const REG_KEY = "HKCU\\SOFTWARE\\MAJESTIC-LAUNCHER";

const VALUE_NAME = "developer";

export function createRegistryDeveloperStore(logger) {
  return {
    read: () => readRegSz(REG_KEY, VALUE_NAME, logger),
    write: (json) => writeRegSz(REG_KEY, VALUE_NAME, json, logger)
  };
}
