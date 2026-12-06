import type { GalleryItem, PeerProfile } from "@/lib/interactup-logic";

export type AudienceKey = "all" | "student" | "college" | "brand" | "founder";

export const DIRECTORY_PROGRAMS: {
  id: string;
  audience: Exclude<AudienceKey, "all">;
  name: string;
  audienceLabel: string;
  format: string;
  ctaLabel: string;
  href: string;
}[] = [
  {
    id: "speak-booth",
    audience: "student",
    name: "30-Second Speak Booth",
    audienceLabel: "Students",
    format: "Daily impromptu speaking drills and pacing feedback",
    ctaLabel: "Open Booth",
    href: "/speak-streak",
  },
  {
    id: "fluency",
    audience: "student",
    name: "Fluency Chapters (Mrs. Shweta Shukla)",
    audienceLabel: "Students",
    format: "Weekly articulation workshops and mock press rooms",
    ctaLabel: "Match Circle",
    href: "/circles",
  },
  {
    id: "connect",
    audience: "student",
    name: "Connect Circle Wellness Mixer",
    audienceLabel: "Students",
    format: "Organic city meetups and peer support across chapters",
    ctaLabel: "View Peers",
    href: "/circles",
  },
  {
    id: "mind-nutrients",
    audience: "founder",
    name: "Mind Nutrients",
    audienceLabel: "Students & Founders",
    format: "Invite-only squads of 6–7 covering casing and operations",
    ctaLabel: "Join Squad",
    href: "/circles",
  },
  {
    id: "immersion",
    audience: "college",
    name: "Delhi University Immersion",
    audienceLabel: "Colleges & Deans",
    format: "2–7 day applied field simulation (₹3,000/student/day)",
    ctaLabel: "Estimate Budget",
    href: "/immersion",
  },
  {
    id: "partners",
    audience: "brand",
    name: "Campus Challenges & CSR Tracks",
    audienceLabel: "Companies & Brands",
    format: "Case competitions and hiring pipelines across 45+ campuses",
    ctaLabel: "Partner Brief",
    href: "/partners",
  },
  {
    id: "launchpad",
    audience: "founder",
    name: "Startup Launchpad & Demo Days",
    audienceLabel: "Founders",
    format: "MVP testing, co-founder search, and pitch deck feedback",
    ctaLabel: "Open Launchpad",
    href: "/launchpad",
  },
];

export const PEER_RADAR: PeerProfile[] = [
  { initials: "AR", name: "Aarav R.", chapter: "Delhi Chapter", activity: "30s Speak Booth (Silver 1)", track: "Speaking" },
  { initials: "MK", name: "Meera K.", chapter: "Bengaluru Connect", activity: "Mind Nutrients Casing Squad #4", track: "Strategy" },
  { initials: "DV", name: "Dev V.", chapter: "Mumbai Chapter", activity: "Startup Launchpad — Co-Founder Search", track: "Startup" },
  { initials: "SP", name: "Sneha P.", chapter: "Pune Chapter", activity: "Fluency Chapters — Mock Press Lead", track: "Speaking" },
];

export const COMMITTEE_MEMBERS = [
  { name: "Megha", role: "President", tenure: "Tenure 2026–2027", focus: "National Strategy & Campus Chapters" },
  { name: "Farahan", role: "National Core Lead", tenure: "Tenure 2026–2027", focus: "Operations & Immersion Programs" },
  { name: "Vedika", role: "National Core Lead", tenure: "Tenure 2026–2027", focus: "Community Circles & Showcases" },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, cat: "meetups", status: "LIVE", badge: "Chapter", title: "Bangalore Connect Circle", desc: "Organic networking and builder meetup across Bengaluru campuses." },
  { id: 2, cat: "debates", status: "ARCHIVE", badge: "Debate", title: "National Mock Press Room", desc: "Impromptu Q&A and stage presence simulation." },
  { id: 3, cat: "talks", status: "WEEKLY", badge: "Mentorship", title: "Fluency Chapters Live", desc: "Articulation and vocal confidence sessions with Mrs. Shweta Shukla." },
  { id: 4, cat: "meetups", status: "OPEN", badge: "Launchpad", title: "Delhi Founder Demo Day", desc: "Student MVPs pitched to peer builders and alumni mentors." },
  { id: 5, cat: "debates", status: "FEATURED", badge: "Immersion", title: "Delhi Market Field Challenge", desc: "Field negotiation and leadership simulation across Delhi hubs." },
  { id: 6, cat: "talks", status: "MILESTONE", badge: "Community", title: "5,000 Members Milestone", desc: "45+ campus chapters and 120+ national showcases completed." },
];
