import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, ShieldCheck } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";
import { LEGAL_DOCUMENTS } from "@/lib/certify/legal";

export const metadata: Metadata = {
  title: "Legal & Policies — OnboardOps Certify",
  description:
    "Legal documentation for OnboardOps Certify: Terms of Service, Privacy Policy, Educational & Certification Disclaimer, Acceptable Use Policy, and Cookie & Local Storage Notice.",
};

export default function LegalIndexPage() {
  const docs = Object.values(LEGAL_DOCUMENTS);

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
            Legal &amp; Governance
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Legal Documentation
          </h1>
          <p className="mt-3 text-base leading-relaxed text-soft">
            Policies, terms, and disclaimers governing the use of OnboardOps Certify and its printable
            certificate verification system.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {docs.map((doc) => (
            <Link
              key={doc.slug}
              href={`/certify/legal/${doc.slug}`}
              className="card group flex flex-col justify-between gap-4 p-6 shadow-sm transition-all hover:border-blue-300 hover:shadow-md sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  {doc.eyebrow}
                </p>
                <h2 className="mt-1 text-lg font-semibold text-ink group-hover:text-blue-600">
                  {doc.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-soft">{doc.summary}</p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-blue-600">
                <FileText className="h-4 w-4" />
                Read
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="card mt-10 flex items-start gap-3 p-5 text-sm text-soft">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
          <p>
            Questions about compliance or enterprise usage?{" "}
            <Link href="/contact" className="font-medium text-blue-600 underline-offset-2 hover:underline">
              Contact OnboardOps
            </Link>{" "}
            or review our{" "}
            <Link href="/certify/standards" className="font-medium text-blue-600 hover:underline">
              Standards &amp; Guidelines
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
