export type ShutdownState = {
  enabled: boolean;
  badge: string;
  title: string;
  subtitle: string;
  letter: string;
  infraNote: string;
  gratitudeNote: string;
  exportDeadline: string;
  kenerIncidentId: number | null;
  kenerSyncedAt: string | null;
  updatedBy: string | null;
  updatedAt: string | null;
};

export const DEFAULT_SHUTDOWN_STATE: ShutdownState = {
  enabled: true,
  badge: "Platform Sunset · Effective December 21, 2026",
  title: "Thank you so much for using OnboardOps.",
  subtitle:
    "After an unforgettable beta run, we are shutting down OnboardOps Workspaces effective December 21, 2026. OnboardOps Certify remains 100% free and live.",
  letter: `Dear OnboardOps community,

Thank you from the bottom of our hearts for trusting OnboardOps with your onboarding workflows, checklists, training records, and teams over this past year.

When we started building OnboardOps, the goal was simple: give shift-based teams, restaurants, clinics, and growing businesses one calm, structured place to handle employee onboarding, policies, training, and accountability without drowning in spreadsheets or messy group chats. We poured months of late nights, rewrites, and real care into every single corner of the product—from audit logs and digital acknowledgments to custom domains, compliance matrices, and staff portals.

At the same time, we want to be completely honest with you about why we are closing OnboardOps Workspaces today.

Simply put, we did not have enough people using OnboardOps to keep up with our ongoing hosting, database, email, and infrastructure payments, and at the end of the day it was no longer worth paying out of pocket every month for a website that almost no one was actively using. Running a full multi-tenant platform—with managed PostgreSQL databases, transactional email delivery, serverless compute, status monitoring, and domain infrastructure—costs real money every single month, even when traffic is quiet. Without enough active teams or sustainable usage to cover those bills, keeping the lights on for the full workspace platform stopped making sense.

On top of the financial reality, our recent infrastructure crunch made the decision even clearer. Hitting Vercel Fluid CPU limits under SSR load, scrambling through an emergency migration to Netlify, and dealing with the encryption key and 2FA reset showed us how fragile it is to keep stretching a platform that isn't supported by real, active demand. Rather than cutting corners or asking teams to rely on rushed infrastructure, we chose to shut down OnboardOps Workspaces cleanly and transparently.

Every single person who signed up, tested a feature, gave us honest feedback, or believed in what we were building meant the world to us. Even if OnboardOps Workspaces never reached the scale we hoped for, building it taught us everything—and we are deeply grateful to everyone who gave it a shot.

As of December 21, 2026, OnboardOps Workspaces is entering read-only sunset mode. You can continue signing in to export all of your workspace records, staff files, and compliance history through January 21, 2027. After that date, workspace data will be permanently deleted. Meanwhile, OnboardOps Certify—our 100% free safety and compliance certification platform—will remain online and free for everyone at /certify.

With deepest gratitude,`,
  infraNote:
    "During our final beta surge, we hit Vercel Fluid CPU exhaustion limits under sustained background and SSR load, requiring an emergency migration to Netlify. During that emergency cutover, our database encryption key and 2FA secrets could not be seamlessly carried over, resulting in a mandatory encryption key and 2FA reset for affected accounts. Rather than asking teams to rebuild trust around rushed infrastructure, we made the honest decision to sunset OnboardOps Workspaces cleanly and give everyone a clear window to export their data.",
  gratitudeNote:
    "Special thanks to RetailNetwork, Roleflow, and every early beta team who tested rough edges, filed thoughtful bug reports, and championed OnboardOps from day one. OnboardOps Certify remains 100% free, open, and actively maintained as our thank-you to the community.",
  exportDeadline: "2027-01-21",
  kenerIncidentId: null,
  kenerSyncedAt: null,
  updatedBy: null,
  updatedAt: null,
};

const EXEMPT_ROUTE_PREFIXES = [
  "/certify",
  "/login",
  "/register",
  "/oauth",
  "/account",
  "/admin",
  "/app",
  "/print",
  "/legal",
  "/newsletter",
  "/status-updates",
  "/support",
  "/contact",
  "/verify",
  "/api",
  "/_next",
];

const EXEMPT_ASSET_PREFIXES = ["/favicon", "/manifest", "/sw.js", "/signature.png"];

export function isShutdownExemptPath(pathname: string): boolean {
  if (EXEMPT_ROUTE_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return true;
  }
  if (EXEMPT_ASSET_PREFIXES.some((p) => pathname === p || pathname.startsWith(p))) {
    return true;
  }
  return false;
}

export function daysUntilExportDeadline(deadline: string): number {
  const parsed = Date.parse(deadline.includes("T") ? deadline : `${deadline}T23:59:59Z`);
  if (!Number.isFinite(parsed)) return 0;
  const diffMs = parsed - Date.now();
  if (diffMs <= 0) return 0;
  return Math.ceil(diffMs / 86_400_000);
}
