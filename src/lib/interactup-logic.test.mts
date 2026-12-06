import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateImmersionBudget,
  matchCircle,
  filterPeers,
  filterGallery,
} from "./interactup-logic.ts";

test("calculateImmersionBudget multiplies students * days * 3000 and clamps bounds", () => {
  assert.equal(calculateImmersionBudget(40, 4), 480000);
  assert.equal(calculateImmersionBudget(10, 1), 20 * 2 * 3000);
  assert.equal(calculateImmersionBudget(200, 10), 150 * 7 * 3000);
});

test("matchCircle returns expected circle for each goal", () => {
  assert.match(matchCircle("Case Solving & Ops").title, /Mind Nutrients/);
  assert.match(matchCircle("Startup & Networking").title, /Startup Launchpad/);
  assert.match(matchCircle("Public Speaking & Fluency").title, /Fluency Chapters/);
});

test("filterPeers filters by track or returns all", () => {
  const sample = [
    { initials: "AR", name: "Aarav", chapter: "Delhi", activity: "Booth", track: "Speaking" },
    { initials: "MK", name: "Meera", chapter: "Bengaluru", activity: "Casing", track: "Strategy" },
  ];
  assert.equal(filterPeers(sample, "All").length, 2);
  assert.equal(filterPeers(sample, "Speaking").length, 1);
});

test("filterGallery filters by category or returns all", () => {
  const items = [
    { id: 1, cat: "meetups", status: "LIVE", badge: "Chapter", title: "BLR", desc: "Meetup" },
    { id: 2, cat: "debates", status: "ARCHIVE", badge: "Debate", title: "Press", desc: "Debate" },
  ];
  assert.equal(filterGallery(items, "all").length, 2);
  assert.equal(filterGallery(items, "debates").length, 1);
});
