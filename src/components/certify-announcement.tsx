"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, ArrowRight, CheckCircle2, X } from "lucide-react";

const KEY = "oo-certify-promo-seen-v1";

/** Modal announcement introducing OnboardOps Certify once per browser outside /certify. */
export function CertifyAnnouncement() {
  const path = usePathname() ?? "";
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (path.startsWith("/certify")) return;
    let seen: string | null = null;
    try {
      seen = localStorage.getItem(KEY);
    } catch {
      /* storage blocked */
    }
    if (seen === "1") return;
    const t = setTimeout(() => setShow(true), 650);
    return () => clearTimeout(t);
  }, [path]);

  function close() {
    setShow(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  }

  if (!show || path.startsWith("/certify")) return null;
  return (
    <div
      className="no-print fixed inset-0 z-[65] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="certify-popup-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-line bg-surface p-6 text-left shadow-2xl"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-3 rounded-md p-1.5 text-soft hover:bg-muted hover:text-ink"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-2 rounded-full border border-line bg-muted px-2.5 py-1 text-[11px] font-semibold text-accent">
          <Award className="h-3.5 w-3.5" />
          New · 100% Free Forever
        </div>

        <h2 id="certify-popup-title" className="mt-3 text-xl font-semibold leading-snug text-ink">
          Introducing OnboardOps Certify
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-soft">
          Free, unlimited safety &amp; compliance certifications built right into OnboardOps — no credit card, no paywalls, and instant printable PDFs.
        </p>

        <ul className="mt-4 space-y-2 text-[13px] text-soft">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span>15 courses: BLS, CPR/AED, First Aid, Food Handler, HIPAA &amp; OSHA</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span>Instant 2-page PDF certificate + cut-out CR80 wallet card</span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            <span>Interactive flashcards, emergency scenarios &amp; QR verification</span>
          </li>
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <Link href="/certify" onClick={close} className="btn-primary !h-9 flex-1 justify-center">
            Explore Free Courses
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button type="button" onClick={close} className="btn !h-9 px-4">
            Maybe later
          </button>
        </div>
      </div>
    </div>
  );
}
