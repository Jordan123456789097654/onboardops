import Link from "next/link";
import QRCode from "qrcode";
import { verifyCertificateToken } from "@/lib/certify/cert-token";
import { getCourse } from "@/lib/certify/courses";
import { CertImages } from "@/components/certify/cert-images";
import { CertSaver } from "@/components/certify/cert-saver";
import { CertEmailForm } from "@/components/certify/cert-email-form";
import { CertifySubnav } from "@/components/certify/subnav";

export const dynamic = "force-dynamic";

export default async function CertificatePage({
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
        <div className="mx-auto max-w-xl px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-ink">Certificate not found</h1>
          <p className="mt-2 text-sm text-soft">
            This certificate link is invalid or incomplete. Complete a free course to generate your printable certificate.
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
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, { width: 220, margin: 1 });
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const fmtShort = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "2-digit", day: "2-digit" });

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
      <div className="mx-auto max-w-[940px] px-4 py-8">
        <CertSaver
          id={verified.payload.id}
          name={verified.payload.name}
          courseSlug={course.slug}
          courseTitle={course.title}
          issuedAt={verified.payload.issuedAt}
          expiresAt={verified.payload.expiresAt}
          token={token}
        />
        <CertImages
          id={verified.payload.id}
          name={verified.payload.name}
          courseTitle={course.title}
          standardRef={course.standardRef}
          shortProviderLabel={shortProviderLabel}
          issuedLong={fmt(verified.payload.issuedAt)}
          expiresLong={fmt(verified.payload.expiresAt)}
          issuedShort={fmtShort(verified.payload.issuedAt)}
          expiresShort={fmtShort(verified.payload.expiresAt)}
          qrDataUrl={qrDataUrl}
          token={token}
          verifyPath={verifyPath}
          instructor={verified.payload.instructor || "Jordan Elwood Daniels"}
          handsOn={Boolean(verified.payload.handsOn)}
        />
        <CertEmailForm token={token} />
      </div>
    </>
  );
}
