import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { WorkspaceShell } from "@/components/WorkspaceShell";
import { CommandPalette } from "@/components/CommandPalette";
import { ActionModal } from "@/components/ActionModal";
import { StartupLoader } from "@/components/StartupLoader";
import { CookiePrivacyBanner } from "@/components/CookiePrivacyBanner";
import { AssistantWidget } from "@/components/AssistantWidget";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://interactup-reimagine-six.vercel.app"),
  title: {
    default: "InteractUp — National Youth NGO & Campus Directory",
    template: "%s | InteractUp",
  },
  description:
    "Weekly speaking rounds, peer casing circles, Startup Launchpad, and Delhi University Immersion across 45+ Indian campuses.",
  icons: {
    icon: "/brand/icon.svg",
  },
  openGraph: {
    type: "website",
    url: "https://interactup-reimagine-six.vercel.app",
    siteName: "InteractUp — Youth Nexus",
    title: "InteractUp — National Youth NGO & Campus Directory",
    description:
      "30s Speak Booths, Peer Casing Circles, Delhi University Immersion, Startup Launchpad, and Member Workplace across 45+ Indian campuses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "InteractUp — National Youth NGO & Campus Directory",
    description:
      "Weekly speaking rounds, peer casing circles, Startup Launchpad, and Delhi University Immersion across 45+ Indian campuses.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${ibmPlex.variable}`}>
      <body suppressHydrationWarning className="antialiased">
        <ThemeProvider>
          <ScrollProgressBar />
          <StartupLoader />
          <WorkspaceShell>{children}</WorkspaceShell>
          <CommandPalette />
          <ActionModal />
          <CookiePrivacyBanner />
          <AssistantWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
