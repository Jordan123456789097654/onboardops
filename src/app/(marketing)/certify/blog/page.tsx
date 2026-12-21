import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";
import { BLOG_ARTICLES } from "@/lib/certify/blog";

export const metadata: Metadata = {
  title: "Safety & Compliance Blog — OnboardOps Certify",
  description:
    "In-depth guides on CPR/BLS employer requirements, FDA Food Code temperature rules, OSHA 29 CFR 1910.1030 Bloodborne Pathogens, and open-access safety training.",
};

export default function CertifyBlogIndexPage() {
  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <section className="max-w-3xl">
          <p className="eyebrow mono uppercase tracking-wider">Journal · Standards &amp; Guides</p>
          <h1 className="section-title mt-2 text-ink">Safety &amp; Compliance Blog</h1>
          <p className="lead mt-4">
            Practical breakdowns of resuscitation guidelines, FDA Food Code rules, OSHA workplace
            standards, and employer credentialing requirements.
          </p>
        </section>

        <section aria-label="Blog articles" className="mt-10 grid gap-6 md:grid-cols-2">
          {BLOG_ARTICLES.map((article) => (
            <article key={article.slug} className="card flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-soft">
                  <span className="badge border-line bg-muted text-ink">{article.category}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTimeMins} min read
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-semibold leading-snug text-ink">
                  <Link href={`/certify/blog/${article.slug}`} className="hover:text-accent">
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-2.5 text-[14px] leading-relaxed text-soft">{article.description}</p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[13px]">
                <time dateTime={article.publishedAt} className="font-mono text-soft">
                  {article.publishedAt}
                </time>
                <Link
                  href={`/certify/blog/${article.slug}`}
                  className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                >
                  Read article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section className="card mt-12 flex flex-col items-start justify-between gap-4 bg-muted p-6 sm:flex-row sm:items-center">
          <div>
            <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
              <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
              Ready to earn a free certificate?
            </p>
            <p className="mt-1 text-[13px] text-soft">
              Browse all 15 standards-aligned courses in CPR, BLS, Food Safety, HIPAA, and OSHA.
            </p>
          </div>
          <Link href="/certify#courses" className="btn-primary shrink-0">
            Browse courses <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </>
  );
}
