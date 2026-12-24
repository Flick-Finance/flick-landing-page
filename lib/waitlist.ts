import "server-only";
import { TELEGRAM_URL } from "./content";

/** Set by Upstash for Redis: the first name from Vercel, the second its own. */
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

/**
 * The form shows until the bot has a link. Without a store the page says
 * "Coming soon" instead, so it never takes an email it cannot keep.
 */
export const WAITLIST_OPEN = !TELEGRAM_URL && Boolean(url && token);

/**
 * Adds an email to the `waitlist` sorted set, scored by when it joined. `NX`
 * keeps the first date if someone joins twice. Throws if it was not saved.
 */
export async function addToWaitlist(email: string) {
  if (!url || !token) throw new Error("The waitlist has no store.");

  const response = await fetch(url, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify(["ZADD", "waitlist", "NX", Date.now(), email]),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    throw new Error(`The waitlist store answered ${response.status}.`);
  }
}
