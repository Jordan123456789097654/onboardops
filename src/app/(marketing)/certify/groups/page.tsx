import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Building2, CheckCircle2, ClipboardCheck, FileDown, QrCode, Users } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";
import { COURSES } from "@/lib/certify/courses";

export const metadata: Metadata = {
  title: "For Employers & Managers — OnboardOps Certify",
  description:
    "How teams and managers use OnboardOps Certify for free staff safety training, verify certificates at /certify/verify, and manage full compliance tracking on OnboardOps.",
};

const WORKFLOW_STEPS = [
  {
    step: "01 · Assign",
    title: "Share free course links with staff",
    description:
      "Send new hires or existing staff directly to any course on OnboardOps Certify. No team seats to buy, no invoices, and no account setup friction.",
  },
  {
    step: "02 · Complete",
    title: "Staff study, pass (80%+), and print PDF",
    description:
      "Employees complete the modules online at their own pace, pass the exam, and download or print their dated certificate with a unique Certificate ID.",
  },
  {
    step: "03 · Verify",
    title: "Instant verification at /certify/verify",
    description:
      "Managers scan the certificate QR code or paste the verification token at /certify/verify to confirm recipient name, course, issue date, and expiration.",
  },
];

const ONBOARDOPS_FEATURES = [
  "Centralized employee onboarding checklists & document collection",
  "Automated expiration reminders for 1-year and 2-year certifications",
  "Audit-ready compliance rosters across locations and departments",
  "Role-based training assignments and policy acknowledgments",
];

export default function GroupsPage() {
  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <section className="max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
            For Employers &amp; Managers
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Free staff safety training with instant certificate verification.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-soft">
            Equip your team with foundational CPR, AED, First-Aid, Bloodborne Pathogens, Food Safety,
            and OSHA refresher training at $0 cost—and verify every submitted certificate in seconds.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/certify/verify"
              className="btn-primary !h-10 !px-5 !text-sm"
            >
              <QrCode className="h-4 w-4" />
              Verify a staff certificate
            </Link>
            <Link
              href="/register"
              className="btn !h-10 !px-5 !text-sm"
            >
              Manage compliance on OnboardOps <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <section className="mt-14">
          <div className="mb-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
              Team Workflow
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              Three steps from onboarding to verified compliance
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="card p-6 shadow-sm"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  {item.step}
                </p>
                <h3 className="mt-2 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="card p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                <ClipboardCheck className="h-4 w-4" />
              </span>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                Instant Verification
              </p>
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink">
              Verify any certificate at /certify/verify
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">
              Every certificate printed from OnboardOps Certify contains a signed token and QR code.
              Scan it with any phone camera or paste the link at{" "}
              <Link href="/certify/verify" className="font-medium text-accent hover:underline">
                /certify/verify
              </Link>{" "}
              to confirm the employee&apos;s name, course completed, issue date, and expiration status.
            </p>
            <div className="mt-6">
              <Link
                href="/certify/verify"
                className="btn !h-10 !px-4 !text-sm"
              >
                Open Verification Tool <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="card p-6 shadow-sm sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                <Building2 className="h-4 w-4" />
              </span>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                Full Compliance Platform
              </p>
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-ink">
              Track your entire team on OnboardOps
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-soft">
              Need centralized record-keeping, renewal alerts, and multi-site compliance dashboards?
              Connect your team&apos;s training workflow with the full OnboardOps platform:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-soft">
              {ONBOARDOPS_FEATURES.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link
                href="/register"
                className="btn-primary !h-10 !px-4 !text-sm"
              >
                Create a workspace <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                Instructor Manuals &amp; Equipment
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
                Employer ~30-Page Instructor Manuals &amp; Equipment
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-soft">
                Run in-house hands-on skills sessions using our free ~30-page classroom manuals,
                skills checkoff sheets, and recommended equipment checklists—then issue verified
                hands-on certificates to your staff.
              </p>
            </div>
            <Link
              href="/app/training/instructor"
              className="btn-primary !h-10 !px-5 !text-sm"
            >
              <BookOpen className="h-4 w-4" />
              Open Manager Instructor Hub →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {COURSES.map((c) => (
              <div
                key={c.slug}
                className="card flex flex-col justify-between p-4 shadow-sm"
              >
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-blue-600">
                    {c.category}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-ink">{c.title}</h3>
                  <p className="mt-1 text-xs text-soft">
                    {c.standardRef} · {c.lessons.length} modules · {c.validYears}y validity
                  </p>
                </div>
                <div className="mt-3 pt-2">
                  <a
                    href={`/api/certify/course/${c.slug}/instructor-manual-pdf`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn w-full justify-center !text-xs"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    ~30-Page Instructor Manual (PDF)
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card mt-10 p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
            <div>
              <h3 className="text-sm font-semibold text-ink">
                Note on regulatory &amp; hands-on requirements
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-soft">
                Online training covers cognitive knowledge only. Employers in regulated healthcare,
                childcare, construction, or food service jurisdictions should verify whether local
                regulations require an in-person skills check or state-licensed provider in addition
                to online coursework.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
