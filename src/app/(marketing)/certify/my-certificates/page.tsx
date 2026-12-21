"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Award, ExternalLink, Printer, ShieldCheck, Trash2 } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";
import {
  readCertWallet,
  writeCertWallet,
  type SavedCertificate,
} from "@/components/certify/cert-saver";

function formatDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function MyCertificatesPage() {
  const [certs, setCerts] = useState<SavedCertificate[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    setCerts(readCertWallet());
    setLoaded(true);
  }, []);

  function handleRemove(cert: SavedCertificate) {
    const next = certs.filter((item) => item.id !== cert.id);
    setCerts(next);
    writeCertWallet(next);
    setAnnouncement(
      `Removed ${cert.courseTitle} certificate ${cert.id} from this device.`
    );
  }

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
          <div>
            <p className="eyebrow">Device wallet</p>
            <h1 className="section-title mt-1 text-ink">My Certificates</h1>
            <p className="mt-2 max-w-2xl text-[14px] text-soft">
              Certificates earned and opened on this browser are saved locally on
              this device for quick printing and verification.
            </p>
          </div>
          <Link href="/certify#courses" className="btn-primary">
            Browse courses
          </Link>
        </div>

        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>

        {!loaded ? (
          <div className="card mt-8 p-8 text-center text-[14px] text-soft">
            Loading saved certificates…
          </div>
        ) : certs.length === 0 ? (
          <section
            aria-labelledby="empty-wallet-heading"
            className="card mt-8 p-10 text-center"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-line bg-muted text-soft">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2
              id="empty-wallet-heading"
              className="mt-4 text-lg font-semibold text-ink"
            >
              No certificates saved on this device yet
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[14px] text-soft">
              Complete any free course and pass the exam to generate your
              printable certificate. It will appear here automatically.
            </p>
            <div className="mt-6">
              <Link href="/certify#courses" className="btn-primary">
                Browse free courses →
              </Link>
            </div>
          </section>
        ) : (
          <section aria-label="Saved certificates" className="mt-8 space-y-4">
            <div className="flex items-center justify-between text-[13px] text-soft">
              <span className="mono" aria-live="polite">
                {certs.length}{" "}
                {certs.length === 1 ? "certificate" : "certificates"} on this
                device
              </span>
            </div>

            <ul className="space-y-4">
              {certs.map((cert) => {
                const expired = Date.parse(cert.expiresAt) < Date.now();
                const certPath = `/certify/certificate?token=${encodeURIComponent(cert.token)}`;
                const verifyPath = `/certify/verify?token=${encodeURIComponent(cert.token)}`;

                return (
                  <li key={cert.id} className="card p-5">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[12px] font-medium uppercase tracking-wider text-soft">
                            Course
                          </span>
                          {expired ? (
                            <span className="badge border-amber-500/40 bg-amber-500/10 text-ink">
                              Expired
                            </span>
                          ) : (
                            <span className="badge border-emerald-500/40 bg-emerald-500/10 text-ink">
                              Active
                            </span>
                          )}
                        </div>

                        <h2 className="mt-1 text-lg font-semibold text-ink">
                          {cert.courseTitle}
                        </h2>

                        <dl className="mt-3 grid gap-x-6 gap-y-2 text-[13px] sm:grid-cols-2 lg:grid-cols-4">
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-wider text-soft">
                              Recipient
                            </dt>
                            <dd className="mt-0.5 font-medium text-ink">
                              {cert.name}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-wider text-soft">
                              ID#
                            </dt>
                            <dd className="mono mt-0.5 text-ink">{cert.id}</dd>
                          </div>
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-wider text-soft">
                              Issued
                            </dt>
                            <dd className="mt-0.5 text-ink">
                              {formatDate(cert.issuedAt)}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[11px] font-medium uppercase tracking-wider text-soft">
                              Expires
                            </dt>
                            <dd className="mt-0.5 text-ink">
                              {formatDate(cert.expiresAt)}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4 lg:border-t-0 lg:pt-0">
                        <Link href={certPath} className="btn-primary">
                          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open / Print</span>
                        </Link>
                        <Link href={verifyPath} className="btn">
                          <ShieldCheck
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Verify</span>
                          <ExternalLink
                            className="h-3 w-3 opacity-60"
                            aria-hidden="true"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleRemove(cert)}
                          aria-label={`Remove ${cert.courseTitle} certificate ${cert.id}`}
                          className="btn text-soft hover:text-ink"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
