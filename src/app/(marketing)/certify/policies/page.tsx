import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, RefreshCw, ShieldAlert, ShieldCheck } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";

export const metadata: Metadata = {
  title: "Training, Exam & Integrity Policies — OnboardOps Certify",
  description:
    "Official OnboardOps Certify policies covering academic and exam honesty, fail and mandatory redo rules, digital-only certificate issuance, revocation, employer acceptance, and ADA accommodations.",
};

const POLICY_SUMMARY = [
  {
    icon: ShieldCheck,
    eyebrow: "Policy 01",
    title: "Academic & Exam Honesty",
    summary:
      "Learners must personally complete all study modules and exams. Automated scripts, proxy test-taking, and credential sharing are strictly prohibited.",
  },
  {
    icon: RefreshCw,
    eyebrow: "Policy 02",
    title: "Fail & Mandatory Redo",
    summary:
      "Passing requires 80% or higher. Scores below 80% trigger an immediate mandatory review of missed topics before an unlimited free retake.",
  },
  {
    icon: CheckCircle2,
    eyebrow: "Policy 03",
    title: "Digital-Only Issuance",
    summary:
      "Certificates and CR80 wallet cards are issued digitally as instant printable PDFs with QR verification. No physical plastic cards are mailed.",
  },
  {
    icon: ShieldAlert,
    eyebrow: "Policy 04",
    title: "Certificate Revocation",
    summary:
      "Forged PDFs, altered OOC- IDs, tampered HMAC-SHA256 tokens, or impersonated completions are voided and fail verification at /certify/verify.",
  },
];

export default function PoliciesPage() {
  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
        <section className="max-w-3xl">
          <p className="eyebrow mono uppercase tracking-wider">Governance · Program Policies</p>
          <h1 className="section-title mt-2 text-ink">
            Training, Exam &amp; Integrity Policies
          </h1>
          <p className="lead mt-4">
            Clear, transparent rules governing course completion, 80% mastery exams, digital-only
            certificate issuance, employer verification, and learner accommodations.
          </p>
        </section>

        <section aria-labelledby="policy-highlights" className="mt-10 grid gap-5 sm:grid-cols-2">
          <h2 id="policy-highlights" className="sr-only">
            Policy Highlights
          </h2>
          {POLICY_SUMMARY.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="card p-6">
                <div className="flex items-center justify-between">
                  <p className="eyebrow mono uppercase tracking-wider">{item.eyebrow}</p>
                  <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                </div>
                <h3 className="mt-2 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-soft">{item.summary}</p>
              </div>
            );
          })}
        </section>

        <article className="legal card mt-12 p-6 sm:p-10">
          <h2 className="!mt-0">1. Academic &amp; Exam Honesty Policy</h2>
          <p>
            Every certificate issued by OnboardOps Certify attests that the named individual personally
            studied the course material and passed the corresponding assessment. To preserve the
            integrity of free training credentials:
          </p>
          <ul>
            <li>
              You must enter your own true legal or workplace name—never another person&apos;s name.
            </li>
            <li>
              You may not use browser automation, bots, or third-party scripts to complete lessons or
              submit exam answers.
            </li>
            <li>
              Exam questions and answer keys may not be scraped, redistributed, or sold commercially.
            </li>
          </ul>

          <h2>2. Fail &amp; Mandatory Redo Policy</h2>
          <p>
            Each course assessment requires a minimum score of <strong>80%</strong> to pass and unlock
            certificate generation.
          </p>
          <ul>
            <li>
              If you score below 80%, no certificate is issued and your attempt is marked{" "}
              <strong>Not Passed</strong>.
            </li>
            <li>
              Before retaking the exam, you are required to review the module sections corresponding
              to missed questions.
            </li>
            <li>
              Retakes are <strong>100% free and unlimited</strong>—there is no waiting-period fee or
              retake surcharge.
            </li>
          </ul>

          <h2>3. Digital-Only Issuance Policy</h2>
          <p>
            To keep OnboardOps Certify completely free worldwide, all credentials are{" "}
            <strong>digital-only</strong>:
          </p>
          <ul>
            <li>
              Upon passing, you can immediately print or save a full-page certificate and a standard{" "}
              <span className="mono text-ink">CR80</span> wallet card directly from your browser.
            </li>
            <li>
              OnboardOps Certify does <strong>not</strong> print, laminate, or mail physical plastic
              cards via postal mail.
            </li>
            <li>
              Certificates are stored locally on your device in{" "}
              <Link href="/certify/my-certificates">My Certs</Link> and can be re-printed anytime.
            </li>
          </ul>

          <h2>4. Certificate Revocation Policy</h2>
          <p>
            Every credential contains a unique <span className="mono text-ink">OOC-</span>{" "}
            Certificate ID and a cryptographically signed <span className="mono text-ink">HMAC-SHA256</span>{" "}
            verification token embedded in its QR code.
          </p>
          <ul>
            <li>
              Any certificate with a modified name, date, course title, or ID fails signature
              verification immediately at <Link href="/certify/verify">/certify/verify</Link>.
            </li>
            <li>
              Certificates obtained through impersonation, automated exam completion, or fraudulent
              means are considered invalid and void.
            </li>
            <li>
              To report suspected certificate tampering or misuse, contact{" "}
              <a href="mailto:support@onboardops.org">support@onboardops.org</a>.
            </li>
          </ul>

          <h2>5. Employer Acceptance Policy</h2>
          <p>
            OnboardOps Certify provides cognitive online training aligned with ILCOR, AHA/ECC, OSHA
            29 CFR, and FDA Food Code guidelines. However, acceptance of any online-only certificate is
            always determined by the hiring employer, licensing board, or state/local regulator.
          </p>
          <ul>
            <li>
              Roles requiring an in-person hands-on manikin skills check (such as hospital clinical
              credentialing) may require a separate in-person evaluation.
            </li>
            <li>
              Employers can verify any learner&apos;s certificate instantly at{" "}
              <Link href="/certify/verify">/certify/verify</Link> with zero account or fee required.
            </li>
          </ul>

          <h2>6. ADA Accommodation Policy</h2>
          <p>
            In accordance with the Americans with Disabilities Act (ADA) and WCAG 2.1 Level AA, all
            courses and exams are untimed, keyboard-navigable, and screen-reader compatible. Learners
            requiring additional accommodations may submit a request via our{" "}
            <Link href="/certify/accessibility">Accessibility Statement</Link> or{" "}
            <Link href="/contact">Contact page</Link>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
            <Link href="/certify/legal" className="btn-primary no-underline">
              View legal documents <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/certify/accreditation" className="btn no-underline">
              Regulatory alignment
            </Link>
          </div>
        </article>
      </div>
    </>
  );
}
