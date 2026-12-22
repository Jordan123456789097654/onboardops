"use client";

import Link from "next/link";
import { ArrowRight, Award, BookOpen, CalendarClock, Download, HeartHandshake, Lock, ServerCrash, ShieldCheck } from "lucide-react";
import { Brand } from "@/components/ui";
import { StatusBadge } from "@/components/status-badge";
import { useClientSession } from "@/components/use-session";
import { daysUntilExportDeadline, type ShutdownState } from "@/lib/shutdown-shared";

const FEATURED_COURSES = [
  {
    slug: "basic-life-support",
    title: "Basic Life Support (BLS)",
    category: "Healthcare & Safety",
    description: "High-quality CPR, AED operation, airway management, and team resuscitation protocols.",
  },
  {
    slug: "standard-cpr-aed",
    title: "Standard CPR & AED",
    category: "Workplace Safety",
    description: "Essential adult, child, and infant CPR techniques and automated external defibrillator use.",
  },
  {
    slug: "food-handler",
    title: "Food Handler Safety",
    category: "Hospitality & Food Service",
    description: "Foodborne illness prevention, safe temperatures, cross-contamination, and sanitation.",
  },
  {
    slug: "hipaa-privacy-security",
    title: "HIPAA Privacy & Security",
    category: "Compliance & Privacy",
    description: "Protecting PHI, administrative safeguards, breach notification, and daily compliance.",
  },
];

const LIGHT_THEME_VARS = {
  "--canvas": "250 250 250",
  "--surface": "255 255 255",
  "--muted": "244 244 245",
  "--line": "228 228 231",
  "--ink": "9 9 11",
  "--soft": "82 82 91",
  "--accent": "29 78 216",
  "--accent-fg": "255 255 255",
  colorScheme: "light" as const,
} as React.CSSProperties;

export function ShutdownScreen({ state, isOwner }: { state: ShutdownState; isOwner: boolean }) {
  const session = useClientSession();
  const daysLeft = daysUntilExportDeadline(state.exportDeadline);
  const letterParagraphs = state.letter
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div
      style={LIGHT_THEME_VARS}
      className="min-h-screen bg-[#fafafa] text-[#09090b] selection:bg-blue-100 selection:text-blue-950"
    >
      {/* Header */}
      <header className="border-b border-zinc-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/" aria-label="OnboardOps home">
              <Brand />
            </Link>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Workspaces: Read-Only Export · Certify: Live
            </span>
          </div>
          <nav className="flex items-center gap-2 text-[13px] font-medium">
            <Link
              href="/certify"
              className="rounded-md px-3 py-1.5 text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              OnboardOps Certify
            </Link>
            {session.signedIn ? (
              <>
                <Link
                  href="/account"
                  className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-900 shadow-sm transition-colors hover:bg-emerald-100"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  Signed in{session.firstName ? ` as ${session.firstName}` : ""}
                </Link>
                <Link
                  href="/app/overview"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50"
                >
                  Export Data
                </Link>
              </>
            ) : (
              <Link
                href="/login?next=/app/overview"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50"
              >
                Sign In / Export
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        {/* Hero */}
        <section className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">
            {state.badge}
          </div>

          <h1 className="mt-5 font-display text-4xl font-semibold tracking-[-0.035em] text-[#09090b] sm:text-5xl">
            {state.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-zinc-600">
            {state.subtitle}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-900">
            <CalendarClock className="h-3.5 w-3.5 shrink-0 text-amber-700" />
            <span>{daysLeft} days left to export (before Jan 21, 2027)</span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/certify"
              className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-opacity hover:opacity-95"
            >
              Explore OnboardOps Certify (Still 100% Free)
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login?next=/app/overview"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:bg-zinc-50"
            >
              <Download className="h-4 w-4 text-zinc-600" />
              Sign In &amp; Export Workspace Data
            </Link>
          </div>
        </section>

        {/* Heartfelt Farewell Letter */}
        <section className="mt-12 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            A Note From Our Founder
          </p>
          <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-zinc-700">
            {letterParagraphs.map((paragraph, idx) => (
              <p key={idx} className="whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-6 text-[15px] font-semibold text-[#09090b]">
            Jordan Daniels &amp; The OnboardOps Team
          </p>
        </section>

        {/* 2-Column Editorial Breakdown */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
                <ServerCrash className="h-4 w-4" />
              </div>
              <h2 className="font-display text-xl font-semibold tracking-tight text-[#09090b]">
                Why we are shutting down
              </h2>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-600">
              {state.infraNote}
            </p>
          </article>

          <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
                <HeartHandshake className="h-4 w-4" />
              </div>
              <h2 className="font-display text-xl font-semibold tracking-tight text-[#09090b]">
                Thank you to our early teams
              </h2>
            </div>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-600">
              {state.gratitudeNote}
            </p>
          </article>
        </section>

        {/* What Happens to Your Data? */}
        <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold tracking-tight text-[#09090b]">
                What Happens to Your Data?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Your workspace remains available in read-only export mode until{" "}
                <strong className="font-semibold text-[#09090b]">January 21, 2027</strong>. You can sign in at any time before then to download your employee records, onboarding checklists, disciplinary logs, and documents. After January 21, 2027, all workspace data will be permanently and irreversibly deleted from our servers.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-blue-700">
                <Link href="/legal/privacy" className="underline underline-offset-2 hover:text-blue-900">
                  Privacy Policy
                </Link>
                <Link href="/legal/retention" className="underline underline-offset-2 hover:text-blue-900">
                  Data Retention &amp; Deletion Schedule
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Featured OnboardOps Certify */}
        <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700">
                <Award className="h-3.5 w-3.5" />
                OnboardOps Certify Remains Open &amp; 100% Free
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#09090b]">
                Free, verifiable workplace certifications
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                While the core OnboardOps HR platform is sunsetting, OnboardOps Certify continues operating at full capacity—free courses, study flashcards, real-world scenarios, and instant certificate verification.
              </p>
            </div>
            <Link
              href="/certify"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              View all courses
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {FEATURED_COURSES.map((course) => (
              <Link
                key={course.slug}
                href={`/certify/course/${course.slug}`}
                className="group rounded-xl border border-zinc-200 bg-[#fafafa] p-4 transition-colors hover:border-blue-300 hover:bg-blue-50/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                    {course.category}
                  </span>
                  <BookOpen className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-blue-700" />
                </div>
                <h3 className="mt-1.5 text-sm font-semibold text-[#09090b] group-hover:text-blue-800">
                  {course.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  {course.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-zinc-500 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge />
            <span className="inline-flex items-center gap-1 text-zinc-500">
              <ShieldCheck className="h-3.5 w-3.5" />
              OnboardOps
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal/privacy" className="hover:text-zinc-900">
              Privacy
            </Link>
            <Link href="/legal/retention" className="hover:text-zinc-900">
              Data Retention
            </Link>
            <Link href="/legal/terms-of-service" className="hover:text-zinc-900">
              Terms of Service
            </Link>
            {isOwner && (
              <Link href="/admin/shutdown" className="mono text-zinc-400 underline underline-offset-2 hover:text-zinc-900">
                Manage Shutdown (/admin/shutdown)
              </Link>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
