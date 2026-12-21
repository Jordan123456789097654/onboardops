import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Clock } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";
import { BLOG_ARTICLES, getBlogArticle } from "@/lib/certify/blog";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const article = getBlogArticle(params.slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.description,
  };
}

export default function CertifyBlogArticlePage({ params }: Props) {
  const article = getBlogArticle(params.slug);
  if (!article) {
    notFound();
  }

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:py-16">
        <Link
          href="/certify/blog"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-soft hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All articles
        </Link>

        <header className="mt-6 border-b border-line pb-8">
          <div className="flex flex-wrap items-center gap-3 text-[12px] text-soft">
            <span className="eyebrow mono uppercase tracking-wider">{article.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt} className="font-mono">
              {article.publishedAt}
            </time>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readTimeMins} min read
            </span>
          </div>

          <h1 className="section-title mt-3 text-ink">{article.title}</h1>
          <p className="lead mt-4">{article.description}</p>
          <p className="mt-4 text-[13px] text-soft">By {article.author}</p>
        </header>

        <article className="mt-8 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-xl font-semibold text-ink">{section.heading}</h2>
              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-[15px] leading-relaxed text-soft">
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-soft">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>

        <aside className="card mt-12 flex flex-col items-start justify-between gap-4 bg-muted p-6 sm:flex-row sm:items-center">
          <div>
            <p className="flex items-center gap-2 text-[14px] font-semibold text-ink">
              <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
              Related Free Course: {article.relatedCourseTitle}
            </p>
            <p className="mt-1 text-[13px] text-soft">
              Study the full curriculum, complete knowledge checks, and earn a verifiable certificate.
            </p>
          </div>
          <Link href={`/certify/course/${article.relatedCourseSlug}`} className="btn-primary shrink-0">
            Start course <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </>
  );
}
