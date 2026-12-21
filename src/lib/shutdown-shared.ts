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

Thank you from the bottom of our hearts for trusting OnboardOps with your onboarding workflows, checklists, and teams over this past year.

Building OnboardOps started with a simple goal: make employee onboarding calm, structured, and genuinely helpful for growing teams. Watching workspaces come to life, seeing real teams ship checklists, and hearing your feedback every single week has been the highlight of our journey.

As of December 21, 2026, OnboardOps Workspaces is entering read-only sunset mode. You can continue signing in to export your workspace data through January 21, 2027, and OnboardOps Certify will remain 100% free and online for everyone.

With deepest gratitude,
Jordan Daniels & The OnboardOps Team`,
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
