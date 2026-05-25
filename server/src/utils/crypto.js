import crypto from "crypto";
import { env } from "../config/env.js";
import { AppError } from "./errors.js";

const getKey = () => {
  if (!env.credentialEncryptionKey) {
    throw new AppError("CREDENTIAL_ENCRYPTION_KEY is not configured", 500, "ENCRYPTION_KEY_MISSING");
  }

  return crypto.createHash("sha256").update(env.credentialEncryptionKey).digest();
};

export const encryptSecret = (value) => {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", getKey(), iv);
  const encrypted = Buffer.concat([cipher.update(value, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${iv.toString("hex")}:${tag.toString("hex")}:${encrypted.toString("hex")}`;
};

export const decryptSecret = (payload) => {
  const [ivHex, tagHex, encryptedHex] = payload.split(":");
  const decipher = crypto.createDecipheriv("aes-256-gcm", getKey(), Buffer.from(ivHex, "hex"));
  decipher.setAuthTag(Buffer.from(tagHex, "hex"));
  return Buffer.concat([
    decipher.update(Buffer.from(encryptedHex, "hex")),
    decipher.final()
  ]).toString("utf8");
};
