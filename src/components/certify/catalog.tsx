"use client";

import { useState } from "react";
import Link from "next/link";
import { COURSE_CATEGORIES, COURSES, type CourseCategory } from "@/lib/certify/courses";

export function CourseCatalog() {
  const [activeCategory, setActiveCategory] = useState<"All" | CourseCategory>("All");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory =
      activeCategory === "All" || course.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    return (
      course.title.toLowerCase().includes(normalizedQuery) ||
      course.category.toLowerCase().includes(normalizedQuery) ||
      course.standardRef.toLowerCase().includes(normalizedQuery) ||
      course.highlights.some((h) => h.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Certification catalog</p>
          <h2 className="section-title mt-1 text-ink">All {COURSES.length} free courses</h2>
        </div>
        <p className="text-[13px] text-soft">
          Digital printable certificates · Valid 1–3 years · Instant QR verification
        </p>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter courses by category"
        >
          {COURSE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === "All"
                ? COURSES.length
                : COURSES.filter((c) => c.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={isActive ? "btn-primary" : "btn"}
              >
                <span>{category}</span>
                <span className="mono text-[11px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="w-full sm:w-72">
          <label htmlFor="course-search" className="sr-only">
            Search courses
          </label>
          <input
            id="course-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, standard, or topic…"
            className="input"
          />
        </div>
      </div>

      <p className="mono mb-6 text-[12px] text-soft" aria-live="polite">
        Showing {filteredCourses.length} of {COURSES.length} courses
      </p>

      {filteredCourses.length === 0 ? (
        <div className="card p-8 text-center">
          <p className="text-[14px] font-medium text-ink">
            No courses match your current search or category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("All");
              setQuery("");
            }}
            className="btn mt-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((c) => (
            <div key={c.slug} className="card flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="badge border-line bg-muted text-soft">{c.category}</span>
                  {c.featured ? (
                    <span className="mono text-[11px] font-medium text-accent">Popular</span>
                  ) : (
                    <span className="mono text-[11px] text-soft">~{c.durationMins}m</span>
                  )}
                </div>

                <h3 className="mt-3 text-[17px] font-semibold leading-snug text-ink">{c.title}</h3>

                <p className="mono mt-1.5 truncate text-[12px] text-soft" title={c.standardRef}>
                  {c.standardRef}
                </p>

                <ul className="mt-4 space-y-1.5 text-[13px] text-soft">
                  <li className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{c.highlights[0]}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{c.highlights[1]}</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <div className="mb-3 flex items-center justify-between text-[12px] text-soft">
                  <span className="mono font-medium text-ink">Free ($0)</span>
                  <span className="mono">
                    Valid {c.validYears} {c.validYears === 1 ? "yr" : "yrs"} · {c.passPct}% pass
                  </span>
                </div>

                <Link href={`/certify/course/${c.slug}`} className="btn-primary w-full">
                  Start course →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export { CourseCatalog as Catalog };
