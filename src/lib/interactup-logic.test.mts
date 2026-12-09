import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateImmersionBudget,
  matchCircle,
  filterPeers,
  filterGallery,
  verifyCertificate,
  sortLeaderboard,
  isVaultUnlocked,
  type GalleryItem,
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

test("filterGallery filters by category including reels or returns all", () => {
  const items: GalleryItem[] = [
    { id: 1, cat: "reels", status: "VIDEO", badge: "Reels & Clips", title: "JAM 2.0", desc: "Reel", mediaType: "video", mediaUrl: "https://www.interactup.in/assets/gallery/jam_reel_1.mp4" },
    { id: 2, cat: "debates", status: "PHOTO", badge: "Debates & Battles", title: "Turncoat", desc: "Debate", mediaType: "image", mediaUrl: "https://www.interactup.in/assets/gallery/turncoat.png" },
  ];
  assert.equal(filterGallery(items, "all").length, 2);
  assert.equal(filterGallery(items, "reels").length, 1);
});

test("verifyCertificate matches case-insensitively or returns null", () => {
  const records = [
    { id: "IU-2026-001", holder: "Aarav R.", program: "30s Speak Booth Gold", issued: "May 2026", chapter: "Delhi" },
  ];
  assert.equal(verifyCertificate(records, "iu-2026-001")?.holder, "Aarav R.");
  assert.equal(verifyCertificate(records, "INVALID"), null);
});

test("sortLeaderboard sorts descending and isVaultUnlocked checks threshold", () => {
  const sorted = sortLeaderboard([
    { name: "B", chapter: "BLR", role: "Student", points: 200 },
    { name: "A", chapter: "DEL", role: "Lead", points: 480 },
  ]);
  assert.equal(sorted[0].name, "A");
  assert.equal(isVaultUnlocked(480, 250), true);
  assert.equal(isVaultUnlocked(480, 600), false);
});
