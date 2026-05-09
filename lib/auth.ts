import { createHmac, timingSafeEqual } from "node:crypto";

export { ADMIN_COOKIE, SESSION_MAX_AGE } from "@/lib/auth-edge";

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error("SESSION_SECRET must be set (>= 16 chars)");
  }
  return secret;
}

function getPassword(): string {
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) throw new Error("ADMIN_PASSWORD is not set");
  return pw;
}

export function checkPassword(input: string): boolean {
  const expected = Buffer.from(getPassword());
  const actual = Buffer.from(input);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

export function signSession(): string {
  const issued = Date.now().toString();
  const mac = createHmac("sha256", getSecret()).update(issued).digest("hex");
  return `${issued}.${mac}`;
}
