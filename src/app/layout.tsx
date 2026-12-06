import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "InteractUp — National Youth NGO & Campus Directory",
  description:
    "Weekly speaking rounds, peer casing circles, Startup Launchpad, and Delhi University Immersion across 45+ Indian campuses.",
  icons: {
    icon: "/brand/icon.svg",
  },
  openGraph: {
    title: "InteractUp — National Youth NGO",
    description: "Student speaking labs, peer circles, Delhi Immersion, and campus partnerships.",
    images: ["/brand/title.svg"],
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
