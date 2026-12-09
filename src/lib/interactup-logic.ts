export interface PeerProfile {
  initials: string;
  name: string;
  chapter: string;
  activity: string;
  track: string;
}

export interface GalleryItem {
  id: number;
  cat: "reels" | "talks" | "debates" | "meetups";
  status: string;
  badge: string;
  title: string;
  desc: string;
  mediaType: "image" | "video";
  mediaUrl: string;
}

export interface CertificateRecord {
  id: string;
  holder: string;
  program: string;
  issued: string;
  chapter: string;
}

export interface LeaderboardMember {
  name: string;
  chapter: string;
  role: string;
  points: number;
}

export function calculateImmersionBudget(students: number, days: number): number {
  const clampedStudents = Math.max(20, Math.min(150, students));
  const clampedDays = Math.max(2, Math.min(7, days));
  return clampedStudents * clampedDays * 3000;
}

export function matchCircle(goal: string): { title: string; desc: string } {
  if (goal === "Case Solving & Ops") {
    return {
      title: "Mind Nutrients (Invite-Only 6–7 Peer Circle)",
      desc: "Business casing, operations, and valuation taught peer-to-peer.",
    };
  }
  if (goal === "Startup & Networking") {
    return {
      title: "Startup Launchpad & Connect Circle",
      desc: "MVP testing, co-founder matchmaking, and city networking mixers.",
    };
  }
  return {
    title: "Fluency Chapters + Weekend Showcases",
    desc: "Led by Mrs. Shweta Shukla and peer mentors with structured stage practice.",
  };
}

export function filterPeers(peers: PeerProfile[], track: string): PeerProfile[] {
  if (track === "All") return peers;
  return peers.filter((p) => p.track === track);
}

export function filterGallery(items: GalleryItem[], cat: string): GalleryItem[] {
  if (cat === "all") return items;
  return items.filter((g) => g.cat === cat);
}

export function verifyCertificate(
  records: CertificateRecord[],
  query: string
): CertificateRecord | null {
  const normalized = query.trim().toUpperCase();
  if (!normalized) return null;
  return records.find((r) => r.id.toUpperCase() === normalized) ?? null;
}

export function sortLeaderboard(members: LeaderboardMember[]): LeaderboardMember[] {
  return [...members].sort((a, b) => b.points - a.points);
}

export function isVaultUnlocked(points: number, threshold: number): boolean {
  return points >= threshold;
}
