import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui";
import { PwaRegister } from "@/components/pwa";
import { UpdateOverlay } from "@/components/update-overlay";
import { MaintenanceGate } from "@/components/maintenance-gate";
import { getAnnouncementCached, getMaintenanceCached } from "@/lib/maintenance";
import { AnnouncementModal } from "@/components/announcement-modal";
import { buildOutageView } from "@/lib/incidents";
import { OutageGate } from "@/components/outage-gate";
import { ChatMount } from "@/components/chat-mount";
import { aiConfigured } from "@/lib/ai/groq";
import { ShutdownGate } from "@/components/shutdown-gate";
import { getShutdownCached } from "@/lib/shutdown";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Inter_Tight({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
  openGraph: { siteName: "OnboardOps", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
  title: { default: "OnboardOps — staff records, discipline and training in one place", template: "%s · OnboardOps" },
  description: "One employee record from day-one onboarding to disciplinary audit trails. Stop running HR out of spreadsheets and training out of group chats.",
};

const themeScript = `document.documentElement.classList.add('js');(function(){try{var t=localStorage.getItem('oo-theme');if(t==='system'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}else if(t!=='dark'){t='light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}})();`;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [maintenance, announcement, outage, shutdown] = await Promise.all([
    getMaintenanceCached(),
    getAnnouncementCached(),
    buildOutageView(),
    getShutdownCached(),
  ]);
  const isOwner = false;
  const firstName: string | null = null;
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <PwaRegister />
        <UpdateOverlay />
        <ToastProvider>
          <MaintenanceGate maintenance={maintenance} announcement={announcement} isOwner={isOwner}>
            <ShutdownGate state={shutdown} isOwner={isOwner}>
              <OutageGate outage={outage} isOwner={isOwner}>{children}</OutageGate>
            </ShutdownGate>
          </MaintenanceGate>
          {announcement.enabled && announcement.style === "modal" && (
            <AnnouncementModal
              message={announcement.message}
              tone={announcement.tone}
              linkUrl={announcement.linkUrl}
              linkLabel={announcement.linkLabel}
              dismissible={announcement.dismissible}
              expiresAt={announcement.expiresAt}
              personalize={announcement.personalize}
              firstName={firstName}
              stamp={announcement.updatedAt ?? "1"}
            />
          )}
          {!shutdown.enabled && <ChatMount enabled={aiConfigured()} />}
        </ToastProvider>
      </body>
    </html>
  );
}
