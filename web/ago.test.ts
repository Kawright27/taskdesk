import assert from "node:assert/strict";
import { test } from "node:test";
import { agoText } from "./ago.ts";

const now = Date.UTC(2026, 11, 9, 12, 0, 0);
const sec = 1000;
const min = 60 * sec;
const hour = 60 * min;
const day = 24 * hour;

test("agoText: just now, minutes, hours, days", () => {
  assert.equal(agoText(now, now), "just now");
  assert.equal(agoText(now - 59 * sec, now), "just now");
  assert.equal(agoText(now - 60 * sec, now), "1 min ago");
  assert.equal(agoText(now - 5 * min, now), "5 min ago");
  assert.equal(agoText(now - 59 * min, now), "59 min ago");
  assert.equal(agoText(now - 60 * min, now), "1 h ago");
  assert.equal(agoText(now - 47 * hour, now), "47 h ago");
  assert.equal(agoText(now - 48 * hour, now), "2 d ago");
  assert.equal(agoText(now - 10 * day, now), "10 d ago");
});

test("agoText: never says 60 min ago", () => {
  assert.equal(agoText(now - (59 * min + 45 * sec), now), "1 h ago");
});

test("agoText: a time in the future reads as just now", () => {
  assert.equal(agoText(now + 5 * min, now), "just now");
});

test("agoText: seconds", () => {
  const o = { seconds: true };
  assert.equal(agoText(now - 3 * sec, now, o), "now");
  assert.equal(agoText(now - 12 * sec, now, o), "12 s ago");
  assert.equal(agoText(now - 59 * sec, now, o), "59 s ago");
  assert.equal(agoText(now - 3 * min, now, o), "3 min ago");
});

test("agoText: hours only", () => {
  assert.equal(agoText(now - 30 * day, now, { daysFrom: Infinity }), "720 h ago");
});

test("agoText: days as a date", () => {
  const at = now - 2 * day;
  const date = new Date(at).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  assert.equal(agoText(now - 23 * hour, now, { daysFrom: 24, days: "date" }), "23 h ago");
  assert.equal(agoText(at, now, { daysFrom: 24, days: "date" }), date);
});
