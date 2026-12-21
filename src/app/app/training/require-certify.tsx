"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Award } from "lucide-react";
import { requireCertifyAction } from "@/actions/certify";
import { COURSES } from "@/lib/certify/courses";
import { Field, Modal, useAction } from "@/components/ui";

export function RequireCertifyModal({
  employees,
}: {
  employees: { id: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const [selectedCerts, setSelectedCerts] = useState<string[]>([]);
  const [selectedEmps, setSelectedEmps] = useState<string[]>([]);
  const [reason, setReason] = useState("Required safety certification");
  const [dueDate, setDueDate] = useState("");
  const router = useRouter();
  const { exec, pending } = useAction();

  const toggleCert = (slug: string) =>
    setSelectedCerts((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));

  const toggleEmp = (id: string) =>
    setSelectedEmps((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const selectAllEmps = () =>
    setSelectedEmps(selectedEmps.length === employees.length ? [] : employees.map((e) => e.id));

  return (
    <>
      <button type="button" className="btn" onClick={() => setOpen(true)}>
        <Award className="h-3.5 w-3.5 text-accent" />
        Require Certify certs
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Require OnboardOps Certify Certifications"
      >
        <div className="space-y-4">
          <p className="text-[12.5px] text-soft">
            Pick any free OnboardOps Certify certifications to require for staff. Each selected certification is added to your Training Academy and assigned to the chosen employees with a direct course link.
          </p>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="label !mb-0">1. Certifications ({selectedCerts.length} selected)</span>
            </div>
            <div className="max-h-44 space-y-1.5 overflow-y-auto rounded-md border border-line p-2.5">
              {COURSES.map((c) => (
                <label key={c.slug} className="flex items-start gap-2 text-[13px]">
                  <input
                    type="checkbox"
                    checked={selectedCerts.includes(c.slug)}
                    onChange={() => toggleCert(c.slug)}
                    className="mt-0.5"
                  />
                  <span>
                    <span className="font-medium text-ink">{c.title}</span>{" "}
                    <span className="text-[11px] text-soft">({c.category} · {c.validYears}y)</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="label !mb-0">2. Employees ({selectedEmps.length} selected)</span>
              {employees.length > 0 && (
                <button
                  type="button"
                  onClick={selectAllEmps}
                  className="text-[11px] font-medium text-accent hover:underline"
                >
                  {selectedEmps.length === employees.length ? "Clear all" : "Select all staff"}
                </button>
              )}
            </div>
            <div className="max-h-40 space-y-1 overflow-y-auto rounded-md border border-line p-2.5">
              {employees.length === 0 ? (
                <p className="text-xs text-soft">No active employees in this workspace yet.</p>
              ) : (
                employees.map((e) => (
                  <label key={e.id} className="flex items-center gap-2 text-[13px]">
                    <input
                      type="checkbox"
                      checked={selectedEmps.includes(e.id)}
                      onChange={() => toggleEmp(e.id)}
                    />
                    <span className="mono">{e.label}</span>
                  </label>
                ))
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Reason">
              <input
                className="input"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Field>
            <Field label="Due date (optional)">
              <input
                className="input mono"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </Field>
          </div>

          <button
            type="button"
            className="btn-primary w-full"
            disabled={pending || selectedCerts.length === 0 || selectedEmps.length === 0}
            onClick={() =>
              exec(
                () =>
                  requireCertifyAction({
                    courseSlugs: selectedCerts,
                    employeeIds: selectedEmps,
                    reason,
                    dueDate,
                  }),
                {
                  onOk: () => {
                    setOpen(false);
                    setSelectedCerts([]);
                    setSelectedEmps([]);
                    router.refresh();
                  },
                  success: "Required certifications assigned and staff notified.",
                }
              )
            }
          >
            Require &amp; Assign ({selectedCerts.length} cert{selectedCerts.length === 1 ? "" : "s"} ×{" "}
            {selectedEmps.length} staff)
          </button>
        </div>
      </Modal>
    </>
  );
}
