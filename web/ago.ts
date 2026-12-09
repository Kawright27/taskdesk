/** How long ago `at` was, as short text: "just now", "5 min ago", "3 h ago", "2 d ago". Pure: pass `now`. */
export type AgoOptions = {
  /** Under a minute, count seconds: "now" under 5 s, then "12 s ago" (instead of "just now"). */
  seconds?: boolean;
  /** From this many hours on, the text says days instead of hours. Default 48; Infinity keeps hours. */
  daysFrom?: number;
  /** How days read: "d" gives "2 d ago" (default), "date" gives the day itself, as "9 Dec". */
  days?: "d" | "date";
};

export function agoText(at: number, now: number, opts: AgoOptions = {}): string {
  const s = Math.max(0, Math.round((now - at) / 1000));
  if (s < 60) {
    if (!opts.seconds) return "just now";
    return s < 5 ? "now" : `${s} s ago`;
  }
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min ago`;
  if (m < (opts.daysFrom ?? 48) * 60) return `${Math.round(m / 60)} h ago`;
  if (opts.days === "date") return new Date(at).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  return `${Math.round(m / 1440)} d ago`;
}
