"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Award, CheckCircle2, ExternalLink } from "lucide-react";
import { submitCertifyTokenAction } from "@/actions/certify";
import { useAction } from "@/components/ui";

export function CertifyTokenSubmit({
  workspaceCourseId,
  certSlug,
  certTitle,
  alreadyPassed,
  existingCode,
}: {
  workspaceCourseId: string;
  certSlug?: string;
  certTitle: string;
  alreadyPassed: boolean;
  existingCode?: string | null;
}) {
  const [tokenInput, setTokenInput] = useState("");
  const router = useRouter();
  const { exec, pending } = useAction();

  return (
    <div className="card mb-6 border-accent/30 p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-accent" />
            <h2 className="text-sm font-semibold text-ink">
              OnboardOps Certify Requirement: {certTitle}
            </h2>
          </div>
          <p className="mt-1 text-[13px] text-soft">
            Complete this certification for free on OnboardOps Certify, then paste your certificate link or token below to verify and mark your workplace requirement passed.
          </p>
        </div>
        {certSlug && (
          <Link href={`/certify/course/${certSlug}`} className="btn-primary !h-8 shrink-0">
            Take Free Course
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>

      {alreadyPassed && existingCode ? (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-[13px] font-medium text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>
            Verified &amp; Passed · Certificate ID: <span className="mono">{existingCode}</span>
          </span>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            exec(() => submitCertifyTokenAction(workspaceCourseId, tokenInput), {
              onOk: () => {
                setTokenInput("");
                router.refresh();
              },
              success: "Certificate verified and requirement marked passed.",
            });
          }}
          className="mt-4 flex flex-col gap-2 sm:flex-row"
        >
          <input
            type="text"
            required
            value={tokenInput}
            onChange={(e) => setTokenInput(e.target.value)}
            placeholder="Paste /certify/certificate?token=... link or token"
            className="input flex-1"
          />
          <button type="submit" disabled={pending || !tokenInput.trim()} className="btn-primary !h-8 shrink-0 px-4">
            {pending ? "Verifying..." : "Verify & Submit Cert"}
          </button>
        </form>
      )}
    </div>
  );
}
