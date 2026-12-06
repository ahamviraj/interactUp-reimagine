export type AudienceKey = "student" | "college" | "brand" | "founder";

export const AUDIENCE_HERO: Record<
  AudienceKey,
  {
    label: string;
    emoji: string;
    titleLead: string;
    titleHighlight: string;
    titleTail: string;
    subtitle: string;
    stat: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  }
> = {
  student: {
    label: "Student / Builder",
    emoji: "🎓",
    titleLead: "Start Before You're ",
    titleHighlight: "Ready.",
    titleTail: " Lead With Us.",
    subtitle:
      "Eliminate stage fear, practice 30-second impromptu speaking, and build authentic peer bonds across 45+ campus chapters — 100% free, zero-ego, and built for ambitious builders.",
    stat: "5,000+ Active Student Builders",
    primaryCta: { label: "Find Your Circle →", href: "/circles" },
    secondaryCta: { label: "Try 30s Speak Booth", href: "/speak-streak" },
  },
  college: {
    label: "College / Dean",
    emoji: "🏛️",
    titleLead: "Experiential ",
    titleHighlight: "Immersion",
    titleTail: " For Your Campus.",
    subtitle:
      "2–7 day applied simulations in Delhi with 360° observation, faculty insights, and real-world market challenges. Transparent cohort pricing starting at ₹3,000/student/day.",
    stat: "45+ Partner Campus Chapters",
    primaryCta: { label: "Estimate Cohort Budget →", href: "/immersion" },
    secondaryCta: { label: "View Pedagogy & Schedule", href: "/immersion#journey" },
  },
  brand: {
    label: "Brand / Partner",
    emoji: "🏢",
    titleLead: "Co-Create With India's ",
    titleHighlight: "Youth Nexus.",
    titleTail: "",
    subtitle:
      "Partner with a registered national NGO reaching 5,000+ ambitious students across 120+ national showcases. Sponsor challenges, discover top talent, and launch campus activations.",
    stat: "120+ National Brand Showcases",
    primaryCta: { label: "Explore Partner Tiers →", href: "/partners" },
    secondaryCta: { label: "Download Media Kit", href: "/partners#tiers" },
  },
  founder: {
    label: "Founder / Community",
    emoji: "🚀",
    titleLead: "Test MVPs. Meet ",
    titleHighlight: "Co-Founders.",
    titleTail: " Ship Fast.",
    subtitle:
      "Pitch your venture on the Startup Launchpad, join invite-only Mind Nutrients casing circles, or launch an InteractUp chapter in your city.",
    stat: "14+ Active Innovation Circles",
    primaryCta: { label: "Open Startup Launchpad →", href: "/launchpad" },
    secondaryCta: { label: "Browse City Chapters", href: "/launchpad#chapters" },
  },
};

export const INITIATIVES = [
  {
    id: "debates",
    category: "speaking",
    badge: "Speaking & Stage",
    hue: "violet",
    title: "Impromptu Debates & Stage Presence",
    description: "Zero-ego weekly speaking arena where builders conquer stage fear in 30-second and 2-minute rounds.",
    cta: "Enter Speak Booth",
    href: "/speak-streak",
  },
  {
    id: "fluency",
    category: "speaking",
    badge: "Mentorship",
    hue: "violet",
    title: "Fluency Chapters (Mrs. Shweta Shukla)",
    description: "Structured articulation, vocal confidence, and mock press rooms led by experienced communication mentors.",
    cta: "Join Fluency Circle",
    href: "/circles",
  },
  {
    id: "connect",
    category: "wellness",
    badge: "Wellness & Bonds",
    hue: "emerald",
    title: "Connect Circle Wellness Mixer",
    description: "Organic networking, mental wellness check-ins, and authentic peer friendships across Bangalore, Delhi & more.",
    cta: "Find Your Circle",
    href: "/circles",
  },
  {
    id: "nutrients",
    category: "strategy",
    badge: "Invite-Only Squads",
    hue: "coral",
    title: "Mind Nutrients & Casing Challenge",
    description: "Collaborative peer-teaching circles of 6–7 students mastering business casing, operations, and valuation.",
    cta: "Match With Squad",
    href: "/circles",
  },
  {
    id: "startup",
    category: "strategy",
    badge: "Venture Lab",
    hue: "coral",
    title: "Startup Launchpad & Demo Days",
    description: "MVP testing, co-founder matchmaking, and live pitch feedback from founders and alumni mentors.",
    cta: "Submit Pitch Deck",
    href: "/launchpad",
  },
  {
    id: "immersion",
    category: "wellness",
    badge: "Campus Flagship",
    hue: "emerald",
    title: "Delhi University Immersion",
    description: "2–7 day applied field simulations, Delhi market challenges, and International Youth Summit pathways.",
    cta: "Estimate Budget",
    href: "/immersion",
  },
];

export const PEER_RADAR = [
  { initials: "AR", name: "Aarav R.", chapter: "Delhi Chapter", activity: "Practicing 30s Speak Booth • Silver 1", track: "Speaking", gradient: "from-violet-600 to-cyan-500" },
  { initials: "MK", name: "Meera K.", chapter: "Bangalore Connect", activity: "Mind Nutrients (Casing Squad #4)", track: "Strategy", gradient: "from-cyan-500 to-emerald-500" },
  { initials: "DV", name: "Dev V.", chapter: "Mumbai Chapter", activity: "Startup Launchpad • Seeking Co-Founder", track: "Startup", gradient: "from-violet-600 to-orange-500" },
  { initials: "SP", name: "Sneha P.", chapter: "Pune Chapter", activity: "Fluency Chapters • Mock Press Lead", track: "Speaking", gradient: "from-emerald-500 to-cyan-500" },
];

export const COMMITTEE_MEMBERS = [
  { name: "Megha", role: "President", tenure: "Tenure 2026–2027", focus: "National Strategy & Campus Chapters" },
  { name: "Farahan", role: "National Core Lead", tenure: "Tenure 2026–2027", focus: "Operations & Immersion Programs" },
  { name: "Vedika", role: "National Core Lead", tenure: "Tenure 2026–2027", focus: "Community Circles & Showcases" },
];

export const GALLERY_ITEMS = [
  { id: 1, cat: "meetups", status: "LIVE", badge: "Chapter", title: "Bangalore Connect Circle", desc: "Organic networking & builder mixer in Bengaluru." },
  { id: 2, cat: "debates", status: "ARCHIVE", badge: "Debate", title: "National Mock Press Room", desc: "High-energy impromptu Q&A and stage presence simulation." },
  { id: 3, cat: "talks", status: "WEEKLY", badge: "Leader Talk", title: "Fluency Chapters Live", desc: "Communication & confidence mastery with Mrs. Shweta Shukla." },
  { id: 4, cat: "meetups", status: "OPEN", badge: "Launchpad", title: "Delhi Founder Demo Day", desc: "Student MVPs pitched to peer builders & mentors." },
  { id: 5, cat: "debates", status: "FEATURED", badge: "Immersion", title: "Delhi Market Field Challenge", desc: "Real-world negotiation & leadership simulation across Delhi hubs." },
  { id: 6, cat: "talks", status: "MILESTONE", badge: "Community", title: "5,000 Builders Celebration", desc: "Celebrating 45+ campus chapters and 120+ national showcases." },
];
