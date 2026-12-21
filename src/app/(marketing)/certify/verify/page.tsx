import Link from "next/link";
import { CheckCircle2, ShieldAlert, XCircle } from "lucide-react";
import { verifyCertificateToken, type CertPayload } from "@/lib/certify/cert-token";
import { getCourse } from "@/lib/certify/courses";
import { CertifySubnav } from "@/components/certify/subnav";
import { CertEmailForm } from "@/components/certify/cert-email-form";

export const dynamic = "force-dynamic";

function extractInput(raw: string): string {
  const s = raw.trim();
  if (!s) return "";
  try {
    if (s.includes("token=") || s.includes("code=")) {
      const u = new URL(
        s.startsWith("http")
          ? s
          : `https://onboardops.org${s.startsWith("/") ? s : `/${s}`}`
      );
      return (u.searchParams.get("token") ?? u.searchParams.get("code") ?? "").trim();
    }
  } catch {
    // Ignore URL parse errors and treat as raw token
  }
  return s;
}

type VerifyResult =
  | { valid: true; payload: CertPayload; expired: boolean; token: string }
  | { valid: false };

function resolveCertificate(input: string): VerifyResult | null {
  if (!input) return null;

  if (input.includes(".")) {
    const verified = verifyCertificateToken(input);
    if (verified.valid) {
      return { ...verified, token: input };
    }
  }

  return { valid: false };
}

export default function VerifyPage({
  searchParams,
}: {
  searchParams: { token?: string; code?: string };
}) {
  const rawInput = extractInput(searchParams.token ?? searchParams.code ?? "");
  const res = resolveCertificate(rawInput);
  const course = res && res.valid ? getCourse(res.payload.courseSlug) : null;
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-2xl px-4 py-12">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink">Verify a Certificate</h1>
        <p className="mt-2 text-sm text-soft">
          Scan the QR code on a printed certificate or paste a verification link or signed token to confirm authenticity.
        </p>

        <form action="/certify/verify" method="GET" className="mt-6 flex gap-2">
          <input
            name="token"
            defaultValue={rawInput}
            placeholder="Paste verification link or signed certificate token..."
            className="flex-1 rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-soft/70 focus:border-accent focus:outline-none"
          />
          <button type="submit" className="btn-primary !h-auto !px-5 !py-2.5 !text-sm !font-semibold">
            Verify
          </button>
        </form>

        {res && (
          <div className="mt-8">
            {!res.valid ? (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-6 text-ink">
                <div className="flex items-center gap-2 text-base font-bold text-rose-700 dark:text-rose-300">
                  <XCircle className="h-5 w-5 text-rose-600" />
                  Invalid or Tampered Certificate
                </div>
                <p className="mt-1 text-sm text-soft">
                  This certificate signature could not be verified. Check that the full verification link or token was pasted.
                </p>
              </div>
            ) : (
              <div
                className={`rounded-xl border p-6 text-ink ${
                  res.expired
                    ? "border-amber-500/40 bg-amber-500/10"
                    : "border-emerald-500/40 bg-emerald-500/10"
                }`}
              >
                <div className="flex items-center gap-2 text-lg font-bold">
                  {res.expired ? (
                    <ShieldAlert className="h-6 w-6 text-amber-600" />
                  ) : (
                    <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  )}
                  {res.expired ? "Certificate Expired" : "Valid Certificate"}
                </div>
                <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase text-soft">Recipient</dt>
                    <dd className="font-bold text-ink">{res.payload.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase text-soft">Course</dt>
                    <dd className="font-bold text-ink">{course?.title}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase text-soft">Certificate ID</dt>
                    <dd className="mono font-semibold text-ink">{res.payload.id}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase text-soft">Issued / Expires</dt>
                    <dd className="font-semibold text-ink">
                      {fmt(res.payload.issuedAt)} → {fmt(res.payload.expiresAt)}
                    </dd>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-4">
                  <Link
                    href={`/certify/certificate?token=${encodeURIComponent(res.token)}`}
                    className="text-xs font-bold text-accent underline underline-offset-2"
                  >
                    View Printable Certificate →
                  </Link>
                  <Link
                    href={`/certify/pass?token=${encodeURIComponent(res.token)}`}
                    className="text-xs font-bold text-accent underline underline-offset-2"
                  >
                    View Mobile Pass →
                  </Link>
                </div>
              </div>
            )}
            {res.valid && <CertEmailForm token={res.token} mode="verification" />}
          </div>
        )}

        <div className="mt-10 border-t border-line pt-6">
          <Link href="/certify" className="text-sm font-medium text-accent hover:underline">
            ← Browse all free courses
          </Link>
        </div>
      </div>
    </>
  );
}
