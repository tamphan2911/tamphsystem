import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

function signature(secret: string, scope: string[], payload: string) {
  return createHmac("sha256", secret)
    .update(JSON.stringify(["learn-reading", ...scope, payload]))
    .digest("base64url");
}

export function openReadingTicket(
  secret: string,
  scope: string[],
  now: number,
) {
  const payload = `${now}.${randomBytes(16).toString("base64url")}`;
  return `${payload}.${signature(secret, scope, payload)}`;
}

export function canQualifyReading(
  secret: string,
  scope: string[],
  ticket: string,
  now: number,
  active: number,
  required: number,
) {
  const [time, nonce, mac, extra] = ticket.split(".");
  if (
    extra !== undefined ||
    !/^\d{13}$/.test(time ?? "") ||
    !/^[\w-]{22}$/.test(nonce ?? "") ||
    !/^[\w-]{43}$/.test(mac ?? "")
  )
    return false;
  const wall = (now - Number(time)) / 1000;
  if (active < required || wall < active || wall > 7 * 86400) return false;
  return timingSafeEqual(
    Buffer.from(mac!),
    Buffer.from(signature(secret, scope, `${time}.${nonce}`)),
  );
}
