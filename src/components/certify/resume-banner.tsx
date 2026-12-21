"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, X } from "lucide-react";
import { COURSES } from "@/lib/certify/courses";

type ResumeItem = {
  slug: string;
  title: string;
  currentModule: number;
  totalModules: number;
  completedCount: number;
};

export function ResumeBanner() {
  const [items, setItems] = useState<ResumeItem[]>([]);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const found: ResumeItem[] = [];
    try {
      for (const course of COURSES) {
        const raw = window.localStorage.getItem(`oo-cert-prog-${course.slug}`);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) continue;

        const valid = new Set(
          parsed.filter(
            (idx): idx is number =>
              typeof idx === "number" &&
              Number.isInteger(idx) &&
              idx >= 0 &&
              idx < course.lessons.length
          )
        );
        if (valid.size === 0) continue;

        const totalModules = course.lessons.length;
        const firstIncomplete = course.lessons.findIndex((_, idx) => !valid.has(idx));
        const currentModule =
          firstIncomplete === -1 ? totalModules : firstIncomplete + 1;

        found.push({
          slug: course.slug,
          title: course.title,
          currentModule,
          totalModules,
          completedCount: valid.size,
        });
      }
    } catch {
      // Ignore storage errors
    }
    setItems(found);
  }, []);

  if (dismissed || items.length === 0) return null;

  const primary = items[0];

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/30 bg-accent/5 px-4 py-3 text-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-fg">
            <BookOpen className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              Pick up where you left off
            </p>
            <Link
              href={`/certify/course/${primary.slug}`}
              className="font-semibold text-ink hover:underline"
            >
              Continue {primary.title} — Module {primary.currentModule} of{" "}
              {primary.totalModules} →
            </Link>
            {items.length > 1 && (
              <p className="mt-0.5 text-xs text-soft">
                +{items.length - 1} other{" "}
                {items.length - 1 === 1 ? "course" : "courses"} in progress:{" "}
                {items
                  .slice(1, 3)
                  .map((it) => (
                    <Link
                      key={it.slug}
                      href={`/certify/course/${it.slug}`}
                      className="underline hover:text-ink"
                    >
                      {it.title} ({it.completedCount}/{it.totalModules})
                    </Link>
                  ))
                  .reduce<React.ReactNode[]>(
                    (acc, el, idx) => (idx === 0 ? [el] : [...acc, ", ", el]),
                    []
                  )}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href={`/certify/course/${primary.slug}`} className="btn-primary">
            Resume →
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss resume banner"
            className="rounded-md p-1.5 text-soft hover:bg-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
