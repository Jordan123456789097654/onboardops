import Link from "next/link";
import QRCode from "qrcode";
import { CheckCircle2, ShieldAlert, ShieldCheck } from "lucide-react";
import { verifyCertificateToken } from "@/lib/certify/cert-token";
import { getCourse } from "@/lib/certify/courses";
import { CertifySubnav } from "@/components/certify/subnav";
import { PassActions } from "./pass-actions";

export const dynamic = "force-dynamic";

export default async function MobilePassPage({
  searchParams,
}: {
  searchParams: { token?: string };
}) {
  const token = searchParams.token ?? "";
  const verified = token ? verifyCertificateToken(token) : { valid: false as const };

  if (!verified.valid) {
    return (
      <>
        <CertifySubnav />
        <div className="mx-auto max-w-sm px-4 py-16 text-center">
          <h1 className="text-xl font-bold text-ink">Mobile Pass Not Found</h1>
          <p className="mt-2 text-sm text-soft">
            This digital pass link is invalid or incomplete. Complete a course to generate your credential pass.
          </p>
          <Link href="/certify" className="btn-primary mt-6 !h-10 !px-5">
            Browse Free Courses
          </Link>
        </div>
      </>
    );
  }

  const course = getCourse(verified.payload.courseSlug)!;
  const verifyPath = `/certify/verify?token=${encodeURIComponent(token)}`;
  const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || "https://onboardops.org"}${verifyPath}`;
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, { width: 280, margin: 1 });

  const fmtShort = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

  const shortProviderLabel =
    course.slug === "basic-life-support"
      ? "BLS"
      : course.slug === "bloodborne-pathogens"
        ? "BBP"
        : course.category === "Food Safety"
          ? "Food Safety"
          : "Safety";

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-sm px-4 py-6 sm:py-10">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-lg">
          {/* Pass Header */}
          <div className="bg-[#1d4ed8] px-5 py-4 text-white">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                  <ShieldCheck className="h-4 w-4 text-white" />
                </div>
                <div className="leading-tight">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-100">OnboardOps</div>
                  <div className="text-xs font-extrabold tracking-wide">CERTIFY PASS</div>
                </div>
              </div>

              {verified.expired ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-1 text-[11px] font-semibold text-amber-100 ring-1 ring-amber-300/40">
                  <ShieldAlert className="h-3.5 w-3.5" /> Expired
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-1 text-[11px] font-semibold text-emerald-50 ring-1 ring-emerald-300/40">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Valid Credential
                </span>
              )}
            </div>

            <div className="mt-4">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                {shortProviderLabel} Provider
              </div>
              <h1 className="mt-0.5 text-lg font-bold leading-snug text-white">{course.title}</h1>
            </div>
          </div>

          {/* Pass Body */}
          <div className="space-y-4 p-5">
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-soft">Credential Holder</div>
              <div className="mt-0.5 text-lg font-bold text-ink">{verified.payload.name}</div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-y border-line py-3">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-soft">Issue Date</div>
                <div className="mt-0.5 text-sm font-semibold text-ink">{fmtShort(verified.payload.issuedAt)}</div>
              </div>
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-soft">Recommended Renewal</div>
                <div className="mt-0.5 text-sm font-semibold text-ink">{fmtShort(verified.payload.expiresAt)}</div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 text-xs">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-soft">Certificate ID</div>
                <div className="mono mt-0.5 font-semibold text-ink">{verified.payload.id}</div>
                <div className="mt-1 text-[11px] text-soft">
                  Instructor: {verified.payload.instructor || "Jordan Elwood Daniels"}
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="flex flex-col items-center rounded-xl border border-line bg-white p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={qrDataUrl} alt={`Verification QR code for ${verified.payload.id}`} className="h-44 w-44" />
              <p className="mt-2 text-center text-[11px] font-medium text-zinc-500">
                Scan to verify authenticity · {course.standardRef}
              </p>
            </div>
          </div>
        </div>

        <PassActions token={token} />
      </div>
    </>
  );
}
