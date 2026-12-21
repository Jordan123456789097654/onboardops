import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export function SupportClosed() {
  return (
    <PageShell
      narrow
      eyebrow="Support closed"
      title="OnboardOps Support is Closed"
      intro="OnboardOps Support is permanently closed as of Dec 21, 2026. Workspace data exports remain open until Jan 21, 2027, and OnboardOps Certify remains 100% free at /certify."
    >
      <div className="flex flex-wrap gap-3">
        <Link href="/certify" className="btn-primary !h-10 !px-5 !text-sm">
          Go to OnboardOps Certify
        </Link>
        <Link href="/login?next=/app/overview" className="btn !h-10 !px-5 !text-sm">
          Export Workspace Data
        </Link>
        <Link href="/" className="btn !h-10 !px-5 !text-sm">
          Platform Sunset Notice
        </Link>
      </div>
    </PageShell>
  );
}
