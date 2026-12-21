import type { Metadata } from "next";
import Link from "next/link";
import { CertifySubnav } from "@/components/certify/subnav";
import { Catalog } from "@/components/certify/catalog";
import { ResumeBanner } from "@/components/certify/resume-banner";

export const metadata: Metadata = {
  title: "Free Online Certifications — OnboardOps Certify",
  description:
    "Free online CPR, BLS, Food Safety, and OSHA workplace training aligned with ILCOR, AHA/ECC, OSHA, and FDA Food Code guidelines. Study at your own pace and print your verifiable certificate.",
};

const REASONS = [
  {
    eyebrow: "01 · Resuscitation",
    title: "ILCOR & AHA/ECC aligned",
    body: "Adult, pediatric, and infant CPR, AED, and healthcare BLS modules follow current international resuscitation and emergency cardiac care guidelines.",
  },
  {
    eyebrow: "02 · Compliance",
    title: "OSHA & FDA Food Code",
    body: "Workplace safety, Bloodborne Pathogens (29 CFR 1910.1030), HazCom, and Food Handler / HACCP training built to current federal standards.",
  },
  {
    eyebrow: "03 · Verification",
    title: "Instant QR verification",
    body: "Every passed exam generates a printable certificate with a unique Certificate ID and scannable QR link that employers can verify in seconds.",
  },
];

export default function CertifyHomePage() {
  return (
    <>
      <CertifySubnav />
      <ResumeBanner />
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:pt-24">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[13px] text-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            100% free · Instant printable certificates · No physical cards
          </p>
          <h1 className="text-[2.6rem] font-semibold leading-[1.05] text-ink sm:text-6xl">
            Study free. Print your certificate.
          </h1>
          <p className="lead mt-6 max-w-2xl">
            Free online CPR, BLS, Food Safety, and OSHA workplace training aligned with ILCOR,
            AHA/ECC, OSHA, and FDA Food Code guidelines. Study at your own pace, pass the exam,
            and print your verifiable certificate immediately.
          </p>
          <p className="mt-3 text-[13px] text-soft">
            No paywalls, no credit card, and unlimited free exam retakes. Digital printable
            certificates only.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#courses" className="btn-primary !h-11 !px-6 !text-sm">
              Browse courses →
            </a>
            <Link href="/certify/verify" className="btn !h-11 !px-6 !text-sm">
              Verify a certificate
            </Link>
          </div>
        </div>
      </section>

      <section id="courses" className="mx-auto max-w-6xl px-4 pt-16 sm:pt-20">
        <Catalog />
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="grid gap-8 md:grid-cols-3">
          {REASONS.map((item) => (
            <div key={item.title} className="border-t-2 border-ink pt-4">
              <p className="eyebrow mono">{item.eyebrow}</p>
              <h3 className="mt-2 text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-line bg-[#0B1220] px-8 py-14 text-white sm:flex-row sm:items-center sm:px-14">
          <div className="max-w-xl">
            <p className="mono text-[12px] font-semibold uppercase tracking-wider text-blue-400">
              For employers &amp; teams
            </p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Onboard your staff with zero training fees.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-300">
              Assign CPR, Bloodborne Pathogens, Food Handler, or OSHA safety courses to your team
              and verify every certificate in seconds using our public QR registry.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/certify/groups"
              className="inline-flex h-11 items-center justify-center rounded-md bg-white px-6 text-sm font-medium text-zinc-950 transition-opacity hover:opacity-90"
            >
              Employer guide →
            </Link>
            <Link
              href="/certify/verify"
              className="inline-flex h-11 items-center justify-center rounded-md border border-white/20 bg-white/5 px-6 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Verify staff ID
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
