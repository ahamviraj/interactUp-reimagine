import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { AudienceDock } from "@/components/AudienceDock";
import { CommandPalette } from "@/components/CommandPalette";
import { ActionModal } from "@/components/ActionModal";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "InteractUp Reimagined — Youth Nexus",
  description:
    "National-level youth NGO empowering 5,000+ student builders, colleges, brands, and founders across 45+ campus chapters.",
  icons: {
    icon: "/brand/icon.jpg",
  },
  openGraph: {
    title: "InteractUp Reimagined — Youth Nexus",
    description: "Reimagining InteractUp's digital identity with a Cyber-Nexus experience.",
    images: ["/brand/title.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${space.variable} ${mono.variable}`}>
      <body className="antialiased">
        <ThemeProvider>
          <div className="nexus-backdrop" aria-hidden="true" />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <AudienceDock />
          <CommandPalette />
          <ActionModal />
        </ThemeProvider>
      </body>
    </html>
  );
}
