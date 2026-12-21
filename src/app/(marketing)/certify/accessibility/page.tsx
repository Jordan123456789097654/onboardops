import type { Metadata } from "next";
import Link from "next/link";
import { Accessibility, ArrowRight, Eye, Keyboard, Monitor, Volume2 } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";

export const metadata: Metadata = {
  title: "ADA & WCAG 2.1 AA Accessibility Statement — OnboardOps Certify",
  description:
    "OnboardOps Certify accessibility commitment: WCAG 2.1 Level AA and Section 508 conformance, keyboard navigation, screen reader support, contrast modes, reduced motion, and accommodation requests.",
};

const PILLARS = [
  {
    icon: Keyboard,
    title: "Full Keyboard Navigation",
    detail:
      "Every course module, exam question, certificate action, and navigation link is operable via keyboard alone (Tab, Shift+Tab, Enter, Space, and Arrow keys) with visible 2px focus-visible outlines and a skip-to-main-content link.",
  },
  {
    icon: Volume2,
    title: "Screen Reader & Semantic HTML",
    detail:
      "Pages use strict heading hierarchies (h1 → h2 → h3), ARIA landmarks, explicit form labels, live status announcements for exam grading and verification results, and scope attributes on all data tables.",
  },
  {
    icon: Eye,
    title: "Color Contrast & Dark Mode",
    detail:
      "Light and dark themes are engineered to meet or exceed WCAG 2.1 AA contrast ratios (4.5:1 for normal text, 3:1 for large text and UI components). Information is never conveyed by color alone.",
  },
  {
    icon: Monitor,
    title: "Reduced Motion & Responsive Zoom",
    detail:
      "Respects prefers-reduced-motion: reduce by disabling non-essential animations and smooth scrolling. Layouts reflow cleanly up to 400% browser zoom without horizontal scrolling or clipped controls.",
  },
];

const CONFORMANCE_TABLE = [
  {
    standard: "WCAG 2.1 Level AA",
    scope: "All public pages, study modules, exams, and certificate views",
    status: "Conformant",
  },
  {
    standard: "Section 508 (Revised)",
    scope: "Federal & public-sector digital accessibility baseline",
    status: "Aligned",
  },
  {
    standard: "ADA Title III",
    scope: "Equal access to free online safety & compliance education",
    status: "Supported",
  },
  {
    standard: "Printable PDF / CR80 Output",
    scope: "High-contrast black-on-white print stylesheets (@media print)",
    status: "Supported",
  },
];

export default function AccessibilityPage() {
  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
        <section className="max-w-3xl">
          <p className="eyebrow mono uppercase tracking-wider">Accessibility · WCAG 2.1 AA</p>
          <h1 className="section-title mt-2 text-ink">
            ADA &amp; WCAG 2.1 Level AA Accessibility Statement
          </h1>
          <p className="lead mt-4">
            OnboardOps Certify is committed to ensuring that free safety, healthcare, food handling,
            and workplace compliance training is accessible to every learner, including people with
            visual, auditory, motor, or cognitive disabilities.
          </p>
        </section>

        <section aria-labelledby="pillars-heading" className="mt-12">
          <h2 id="pillars-heading" className="text-2xl font-semibold text-ink">
            Core Accessibility Features
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-accent">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-soft">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="conformance-heading" className="mt-14">
          <h2 id="conformance-heading" className="text-2xl font-semibold text-ink">
            Standards &amp; Conformance Summary
          </h2>
          <div className="card mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead className="border-b border-line bg-muted text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Standard / Guideline
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Scope
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CONFORMANCE_TABLE.map((row) => (
                  <tr key={row.standard}>
                    <td className="px-4 py-3 font-medium text-ink">{row.standard}</td>
                    <td className="px-4 py-3 text-soft">{row.scope}</td>
                    <td className="px-4 py-3 font-medium text-accent">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="accommodations-heading" className="legal mt-14 card p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <Accessibility className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="accommodations-heading" className="!mt-0 text-xl font-semibold text-ink">
              Testing, Accommodations &amp; Feedback
            </h2>
          </div>

          <h3>Untimed Exams &amp; Self-Paced Study</h3>
          <p>
            All OnboardOps Certify courses and final exams are <strong>untimed</strong> by default,
            allowing learners who use screen readers, magnification, switch devices, or extended
            processing time to complete every assessment without artificial time pressure.
          </p>

          <h3>Tested Assistive Technologies</h3>
          <ul>
            <li>NVDA and JAWS on Windows with Chrome, Edge, and Firefox</li>
            <li>VoiceOver on macOS and iOS Safari</li>
            <li>Keyboard-only navigation and OS-level high-contrast / reduced-motion modes</li>
          </ul>

          <h3>Request an Accommodation or Report a Barrier</h3>
          <p>
            If you encounter an accessibility barrier on any page, study module, exam, or certificate
            view, or if you need an alternative format, email{" "}
            <a href="mailto:support@onboardops.org">support@onboardops.org</a> with the subject line{" "}
            <span className="mono text-ink">ADA Accommodation Request</span> and the page URL. We
            respond to all accessibility inquiries within 2 business days.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary no-underline">
              Contact support <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/certify/policies" className="btn no-underline">
              View training policies
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
