import * as crypto from "crypto";

// [D2] - Encryption untuk token password reset
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY || "default-32-char-encryption-key!!"; // Harus 32 karakter
const IV_LENGTH = 16;
const ALGORITHM = "aes-256-cbc";

export function encryptToken(text: string): string {
  const iv = crypto.randomBytes(IV_LENGTH);
  const key = Buffer.from(ENCRYPTION_KEY.padEnd(32).slice(0, 32));
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);

  let encrypted = cipher.update(text, "utf8", "hex");
  encrypted += cipher.final("hex");

  return `${iv.toString("hex")}:${encrypted}`;
}

export function decryptToken(encryptedText: string): string {
  const [ivHex, encrypted] = encryptedText.split(":");
  const iv = Buffer.from(ivHex, "hex");
  const key = Buffer.from(ENCRYPTION_KEY.padEnd(32).slice(0, 32));
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);

  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");

  return decrypted;
}

export function generateResetToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function createPasswordResetToken(userId: string): {
  token: string;
  encryptedToken: string;
  expiresAt: Date;
} {
  const rawToken = `${userId}:${generateResetToken()}:${Date.now()}`;
  const encryptedToken = encryptToken(rawToken);
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 jam

  return {
    token: rawToken,
    encryptedToken,
    expiresAt,
  };
}