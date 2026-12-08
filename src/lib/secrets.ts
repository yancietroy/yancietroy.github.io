// Small hidden extras around the site. Finding one shows a toast and ticks the counter.
// Kept in localStorage so a returning visitor keeps what they found.

export const secrets = {
  "under-budget": { name: "Budget hero", hint: "Checked out 5+ items under budget" },
  "picked-up": { name: "Picked up", hint: "Answered Fifi's call" },
  "declined": { name: "Do not disturb", hint: "Declined Fifi's call" },
  "full-call": { name: "Stayed on the line", hint: "Heard the whole call" },
  "petted": { name: "Cat person", hint: "Gave the cat some attention" },
  "summoned": { name: "Summoner", hint: "Typed her name" },
  "receipt": { name: "Keeps receipts", hint: "Reprinted the receipt" },
  "night-owl": { name: "Night owl", hint: "Visited between midnight and 5 AM" },
  "bottom": { name: "Reached the end", hint: "Scrolled all the way down" },
} as const;

export type SecretId = keyof typeof secrets;
export const secretCount = Object.keys(secrets).length;
const KEY = "yts-secrets";

export function foundSecrets(): SecretId[] {
  if (typeof window === "undefined") return [];
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(list) ? list.filter((id): id is SecretId => id in secrets) : [];
  } catch {
    return [];
  }
}

export function unlock(id: SecretId) {
  if (typeof window === "undefined") return;
  const found = foundSecrets();
  if (found.includes(id)) return;
  const next = [...found, id];
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* private mode: the toast still shows, it just won't persist */
  }
  window.dispatchEvent(new CustomEvent("secret", { detail: { id, count: next.length } }));
}
