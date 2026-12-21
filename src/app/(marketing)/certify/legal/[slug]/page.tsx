import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";
import { LEGAL_DOCUMENTS } from "@/lib/certify/legal";

export function generateStaticParams() {
  return Object.keys(LEGAL_DOCUMENTS).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const doc = LEGAL_DOCUMENTS[params.slug];
  if (!doc) {
    return { title: "Document Not Found" };
  }
  return {
    title: `${doc.title} — OnboardOps Certify`,
    description: doc.summary,
  };
}

export default function LegalDocumentPage({ params }: { params: { slug: string } }) {
  const doc = LEGAL_DOCUMENTS[params.slug];
  if (!doc) {
    notFound();
  }

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <Link
          href="/certify/legal"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-soft hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All Legal Documents
        </Link>

        <header className="mt-5 border-b border-line pb-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
            {doc.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            {doc.title}
          </h1>
          <p className="mt-2 font-mono text-xs text-soft">
            {doc.updated} · {doc.sections.length} Sections
          </p>
          <p className="mt-4 text-sm leading-relaxed text-soft">{doc.summary}</p>
        </header>

        <div className="mt-8 space-y-9">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold text-ink">{section.heading}</h2>

              {section.body && section.body.length > 0 && (
                <div className="mt-2.5 space-y-3 text-sm leading-relaxed text-soft">
                  {section.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}

              {section.list && section.list.length > 0 && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-soft">
                  {section.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}

              {section.subsections && section.subsections.length > 0 && (
                <div className="mt-4 space-y-4 border-l-2 border-line pl-4">
                  {section.subsections.map((sub) => (
                    <div key={sub.subheading}>
                      <h3 className="text-sm font-semibold text-ink">{sub.subheading}</h3>
                      {sub.paragraphs && sub.paragraphs.length > 0 && (
                        <div className="mt-1.5 space-y-2 text-sm leading-relaxed text-soft">
                          {sub.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      )}
                      {sub.list && sub.list.length > 0 && (
                        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-soft">
                          {sub.list.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <footer className="mt-12 border-t border-line pt-6">
          <p className="text-xs text-soft">
            Other legal documents:{" "}
            {Object.values(LEGAL_DOCUMENTS)
              .filter((d) => d.slug !== doc.slug)
              .map((d, index, arr) => (
                <span key={d.slug}>
                  <Link href={`/certify/legal/${d.slug}`} className="text-blue-600 hover:underline">
                    {d.title}
                  </Link>
                  {index < arr.length - 1 ? " · " : ""}
                </span>
              ))}
          </p>
        </footer>
      </div>
    </>
  );
}
