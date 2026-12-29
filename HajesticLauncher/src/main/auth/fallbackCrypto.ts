import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from "node:crypto";

const ALGORITHM = "aes-256-gcm";

const IV_LENGTH = 12;

const FALLBACK_PASSWORD = "majestic-launcher-fallback-2025-IR^!QmTk";

const FALLBACK_SALT = "majestic-launcher-fallback-salt";

const KEY = scryptSync(FALLBACK_PASSWORD, FALLBACK_SALT, 32);

export function encryptFallback(plaintext) {
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv(ALGORITHM, KEY, iv);
  const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    iv: iv.toString("base64"),
    content: ciphertext.toString("base64"),
    tag: tag.toString("base64")
  };
}

export function decryptFallback(payload) {
  const iv = Buffer.from(payload.iv, "base64");
  const decipher = createDecipheriv(ALGORITHM, KEY, iv);
  decipher.setAuthTag(Buffer.from(payload.tag, "base64"));
  const plaintext = Buffer.concat([
    decipher.update(Buffer.from(payload.content, "base64")),
    decipher.final()
  ]);
  return plaintext.toString("utf8");
}

export function isEncryptedFallback(value) {
  return typeof value === "object" && value !== null && typeof value.iv === "string" && typeof value.content === "string" && typeof value.tag === "string";
}
