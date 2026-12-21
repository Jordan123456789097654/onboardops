import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Shield } from "lucide-react";
import { COURSES, getCourse } from "@/lib/certify/courses";
import { CertifySubnav } from "@/components/certify/subnav";
import { CoursePlayer } from "./player";

export function generateStaticParams() {
  return COURSES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const course = getCourse(params.slug);
  return { title: course ? course.title : "Course" };
}

export default function CoursePage({ params }: { params: { slug: string } }) {
  const course = getCourse(params.slug);
  if (!course) notFound();

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-4xl px-4 py-10">
        <Link
          href="/certify"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-soft hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" /> All courses
        </Link>

        <div className="mt-4 rounded-2xl border border-line bg-surface p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-soft">
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-700 dark:text-emerald-300">
              100% Free
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> ~{course.durationMins} min
            </span>
            <span className="inline-flex items-center gap-1">
              <Shield className="h-3.5 w-3.5 text-accent" /> Valid {course.validYears}{" "}
              {course.validYears === 1 ? "Year" : "Years"}
            </span>
            <span>Pass: {course.passPct}%</span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">{course.title}</h1>
          <p className="mt-1 text-sm text-soft">{course.highlights.join(" · ")}</p>
        </div>

        <CoursePlayer course={course} />
      </div>
    </>
  );
}
