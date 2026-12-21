"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileDown,
  Mail,
  QrCode,
  Wrench,
} from "lucide-react";
import { manualIssueCertAction } from "@/actions/certify";
import { COURSES } from "@/lib/certify/courses";
import { getRecommendedEquipment } from "@/lib/certify/equipment";
import { Field, useAction } from "@/components/ui";

type EmployeeItem = {
  id: string;
  staffCode: string;
  fullName: string;
  email: string;
};

type IssuedResult = {
  certId: string;
  token: string;
  certificateUrl: string;
  pdfUrl: string;
  emailSent: boolean;
};

export function InstructorClient({
  employees,
  defaultInstructor,
}: {
  employees: EmployeeItem[];
  defaultInstructor: string;
}) {
  const router = useRouter();
  const { exec, pending } = useAction();

  // Section 1: Selected course for Instructor Manuals & Equipment
  const [selectedCourseSlug, setSelectedCourseSlug] = useState(COURSES[0]?.slug ?? "cpr-aed");
  const selectedCourse = COURSES.find((c) => c.slug === selectedCourseSlug) ?? COURSES[0];
  const equipment = getRecommendedEquipment(selectedCourse.category);

  // Section 2: Manual Hands-On Certificate Issuance
  const [issueCourseSlug, setIssueCourseSlug] = useState(COURSES[0]?.slug ?? "cpr-aed");
  const [isExternal, setIsExternal] = useState(employees.length === 0);
  const [employeeId, setEmployeeId] = useState(employees[0]?.id ?? "");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [instructorName, setInstructorName] = useState(defaultInstructor || "Jordan Elwood Daniels");
  const [notes, setNotes] = useState("");
  const [issued, setIssued] = useState<IssuedResult | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    exec(
      () =>
        manualIssueCertAction({
          courseSlug: issueCourseSlug,
          employeeId: isExternal ? undefined : employeeId,
          recipientName: isExternal ? recipientName : undefined,
          recipientEmail: isExternal ? recipientEmail : undefined,
          instructorName,
          notes,
        }),
      {
        onOk: (data) => {
          setIssued(data);
          router.refresh();
        },
        success: "Hands-on certificate issued.",
      }
    );
  };

  return (
    <div className="space-y-8">
      {/* Section 1: ~30-Page Employer & Instructor Training Books */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-ink">
            ~30-Page Employer &amp; Instructor Training Books
          </h2>
          <p className="text-[13px] text-soft">
            Select any of the 15 courses to download its full ~30-page classroom instructor manual,
            printable student study guide, and recommended hands-on training equipment.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Course Selector List */}
          <div className="card p-4 lg:col-span-2">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="label !mb-0">All 15 Certification Courses</span>
              <span className="mono text-xs text-soft">{COURSES.length} courses</span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {COURSES.map((c) => {
                const active = c.slug === selectedCourse.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => setSelectedCourseSlug(c.slug)}
                    className={`rounded-md border p-3 text-left transition ${
                      active
                        ? "border-accent bg-muted"
                        : "border-line hover:bg-muted/60"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13px] font-semibold text-ink">{c.title}</span>
                      <span className="mono shrink-0 text-[11px] text-soft">
                        {c.validYears}y
                      </span>
                    </div>
                    <p className="mt-1 text-[11.5px] text-soft">
                      {c.category} · {c.lessons.length} modules · {c.standardRef}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Course Manual + Equipment Panel */}
          <div className="space-y-4">
            <div className="card p-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold text-ink">{selectedCourse.title}</h3>
              </div>
              <p className="mt-1 text-xs text-soft">
                {selectedCourse.category} · {selectedCourse.standardRef} · Valid{" "}
                {selectedCourse.validYears} year{selectedCourse.validYears === 1 ? "" : "s"}
              </p>

              <div className="mt-4 space-y-2">
                <a
                  href={`/api/certify/course/${selectedCourse.slug}/instructor-manual-pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                >
                  <FileDown className="h-4 w-4" />
                  Download ~30-Page Instructor Manual (PDF)
                </a>
                <a
                  href={`/api/certify/course/${selectedCourse.slug}/guide-pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full justify-center"
                >
                  <FileDown className="h-4 w-4" />
                  Study Guide (PDF)
                </a>
              </div>
            </div>

            <div className="card p-4">
              <div className="flex items-center gap-2">
                <Wrench className="h-4 w-4 text-accent" />
                <h3 className="text-sm font-semibold text-ink">
                  Recommended Training Equipment
                </h3>
              </div>
              <p className="mt-1 text-xs text-soft">
                Suggested gear for running in-person skills checkoffs in{" "}
                <span className="font-medium text-ink">{selectedCourse.category}</span>.
              </p>

              <ul className="mt-3 space-y-2.5">
                {equipment.map((item) => (
                  <li
                    key={item.name}
                    className="rounded-md border border-line p-2.5 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-medium text-ink">{item.name}</span>
                      <span className="mono shrink-0 text-[11px] text-soft">
                        {item.estPrice}
                      </span>
                    </div>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-soft">
                      {item.purpose}
                    </p>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-[11.5px] font-medium text-accent hover:underline"
                    >
                      View supplier <ExternalLink className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Manually Issue Hands-On Certificate */}
      <section className="card p-5 sm:p-6">
        <div className="flex items-start gap-2.5">
          <Award className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Manually Issue Hands-On Certificate
            </h2>
            <p className="text-[13px] text-soft">
              Record a completed in-person skills checkoff, sign the certificate with a custom
              instructor name, update the employee&apos;s Training Academy record, and email the
              2-page PDF + wallet card.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Certification Course">
              <select
                className="input"
                value={issueCourseSlug}
                onChange={(e) => setIssueCourseSlug(e.target.value)}
              >
                {COURSES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title} ({c.category} · {c.validYears}y)
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Custom Instructor Name">
              <input
                className="input"
                value={instructorName}
                onChange={(e) => setInstructorName(e.target.value)}
                placeholder="e.g. Jordan Elwood Daniels"
                required
                minLength={2}
              />
            </Field>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="label !mb-0">Recipient</span>
              {employees.length > 0 && (
                <label className="flex cursor-pointer items-center gap-2 text-xs text-soft">
                  <input
                    type="checkbox"
                    checked={isExternal}
                    onChange={(e) => setIsExternal(e.target.checked)}
                  />
                  <span>External / Custom person</span>
                </label>
              )}
            </div>

            {!isExternal && employees.length > 0 ? (
              <Field label="Workspace Employee">
                <select
                  className="input"
                  value={employeeId}
                  onChange={(e) => setEmployeeId(e.target.value)}
                  required
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.staffCode} — {emp.fullName} ({emp.email})
                    </option>
                  ))}
                </select>
              </Field>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Recipient Full Name">
                  <input
                    className="input"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    placeholder="Full name on certificate"
                    required
                    minLength={2}
                  />
                </Field>
                <Field label="Recipient Email (optional)">
                  <input
                    className="input"
                    type="email"
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    placeholder="person@company.com"
                  />
                </Field>
              </div>
            )}
          </div>

          <Field label="Hands-On Checkoff Notes (optional)">
            <textarea
              className="input min-h-[76px] py-2"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Demonstrated 2 cycles of 30:2 compressions on QCPR manikin and AED pad placement."
            />
          </Field>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="btn-primary"
              disabled={pending}
            >
              <Award className="h-4 w-4" />
              {pending ? "Issuing Certificate..." : "Issue & Email Certificate"}
            </button>
          </div>
        </form>

        {issued && (
          <div className="mt-5 rounded-md border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <span className="text-sm font-semibold text-ink">
                  Issued Certificate{" "}
                  <span className="mono">{issued.certId}</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-soft">
                <Mail className="h-3.5 w-3.5" />
                {issued.emailSent
                  ? "Certificate emailed to recipient"
                  : "No email sent (no valid email provided or mail disabled)"}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                href={issued.certificateUrl}
                target="_blank"
                className="btn-primary"
              >
                <Award className="h-3.5 w-3.5" />
                View Certificate
              </Link>
              <a
                href={issued.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <FileDown className="h-3.5 w-3.5" />
                Download 2-Page PDF
              </a>
              <Link
                href={`/certify/verify?token=${encodeURIComponent(issued.token)}`}
                target="_blank"
                className="btn"
              >
                <QrCode className="h-3.5 w-3.5" />
                Verify
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
