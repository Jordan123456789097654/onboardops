import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, CalendarClock, ShieldAlert } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";

export const metadata: Metadata = {
  title: "Regulatory Alignment & Curriculum Review — OnboardOps Certify",
  description:
    "How OnboardOps Certify aligns with ILCOR, AHA/ECC, OSHA 29 CFR 1910.1030/1910.151/1910.1200/1910.147/1910.157, FDA Food Code, FALCPA/FASTER Act, and EEOC Title VII, plus our review cadence.",
};

const ALIGNMENT_MATRIX = [
  {
    authority: "ILCOR",
    citation: "International Consensus on CPR & ECC Science",
    courses: "Adult/Child/Infant CPR, AED, Healthcare BLS",
    focus: "Compression depth/rate, recoil, minimal pauses, early defibrillation.",
  },
  {
    authority: "AHA / ECC",
    citation: "Emergency Cardiovascular Care Guidelines",
    courses: "CPR, AED, First-Aid, BLS, Pediatric Care",
    focus: "Chains of Survival, 30:2 / 15:2 ratios, choking relief, team resuscitation.",
  },
  {
    authority: "OSHA 29 CFR 1910.1030",
    citation: "Bloodborne Pathogens Standard",
    courses: "Bloodborne Pathogens (BBP)",
    focus: "Universal precautions, Exposure Control Plans, PPE, sharps, HBV awareness.",
  },
  {
    authority: "OSHA 29 CFR 1910.151",
    citation: "Medical Services & First Aid",
    courses: "Workplace First Aid & Emergency Care",
    focus: "Bleeding control, shock, burns, fractures, sudden illness response.",
  },
  {
    authority: "OSHA 29 CFR 1910.1200",
    citation: "Hazard Communication (HazCom / GHS)",
    courses: "OSHA HazCom & Chemical Safety",
    focus: "GHS pictograms, signal words, labels, and 16-section Safety Data Sheets.",
  },
  {
    authority: "OSHA 29 CFR 1910.147",
    citation: "Control of Hazardous Energy (LOTO)",
    courses: "Lockout/Tagout (LOTO) Awareness",
    focus: "Energy isolation, authorized vs. affected roles, zero-energy verification.",
  },
  {
    authority: "OSHA 29 CFR 1910.157",
    citation: "Portable Fire Extinguishers",
    courses: "Fire Safety & Extinguisher Use",
    focus: "Fire classes A–K, PASS technique, incipient-stage limits, evacuation.",
  },
  {
    authority: "FDA Food Code & HACCP",
    citation: "Model Food Code & Critical Control Points",
    courses: "Food Handler Safety & HACCP",
    focus: "TCS foods, 41°F–135°F danger zone, cook/cool temps, hygiene.",
  },
  {
    authority: "FALCPA & FASTER Act",
    citation: "Food Allergen Labeling & Consumer Protection",
    courses: "Food Allergen Awareness",
    focus: "Big 9 allergens (including sesame), cross-contact prevention, anaphylaxis.",
  },
  {
    authority: "EEOC Title VII",
    citation: "Civil Rights Act of 1964 · Workplace Harassment",
    courses: "Workplace Harassment & Respect",
    focus: "Quid pro quo, hostile work environment, bystander intervention, reporting.",
  },
];

const REVIEW_CADENCE = [
  {
    cadence: "Quarterly",
    scope: "Link, regulatory citation, and errata audit across all courses and quick-reference guides.",
  },
  {
    cadence: "Annual",
    scope: "Full curriculum alignment review against updated OSHA, FDA Food Code, and EEOC guidance.",
  },
  {
    cadence: "Event-Driven",
    scope: "Immediate module updates following major ILCOR/AHA ECC guideline publications or federal rule changes.",
  },
];

export default function AccreditationPage() {
  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <section className="max-w-3xl">
          <p className="eyebrow mono uppercase tracking-wider">Curriculum Governance</p>
          <h1 className="section-title mt-2 text-ink">
            Regulatory Alignment &amp; Curriculum Review
          </h1>
          <p className="lead mt-4">
            Every OnboardOps Certify course is mapped directly to published resuscitation science,
            federal workplace safety regulations, food protection codes, and equal-employment
            standards.
          </p>
        </section>

        <section aria-labelledby="non-affiliation" className="card mt-8 border-l-4 border-l-accent p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <h2 id="non-affiliation" className="text-base font-semibold text-ink">
                Transparency &amp; Non-Affiliation Notice
              </h2>
              <p className="mt-1.5 text-[14px] leading-relaxed text-soft">
                OnboardOps Certify is an independent free educational platform. We align our
                curriculum with published guidelines from ILCOR, AHA/ECC, OSHA, FDA, and EEOC, but
                we are not an accredited agency of—and are not affiliated with or endorsed by—any
                government agency or private association.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="matrix-heading" className="mt-12">
          <div className="flex items-center gap-2.5">
            <BookOpenCheck className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="matrix-heading" className="text-2xl font-semibold text-ink">
              Standards &amp; Regulatory Mapping
            </h2>
          </div>

          <div className="card mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead className="border-b border-line bg-muted text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Authority / Code
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Reference Standard
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Aligned Courses
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Core Competencies Covered
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ALIGNMENT_MATRIX.map((row) => (
                  <tr key={row.authority}>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-ink mono text-[13px]">
                      {row.authority}
                    </td>
                    <td className="px-4 py-3 font-medium text-ink">{row.citation}</td>
                    <td className="px-4 py-3 text-accent font-medium">{row.courses}</td>
                    <td className="px-4 py-3 text-soft">{row.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="cadence-heading" className="mt-14">
          <div className="flex items-center gap-2.5">
            <CalendarClock className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="cadence-heading" className="text-2xl font-semibold text-ink">
              Curriculum Review Cadence
            </h2>
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {REVIEW_CADENCE.map((item) => (
              <div key={item.cadence} className="card p-6">
                <p className="eyebrow mono uppercase tracking-wider">{item.cadence}</p>
                <h3 className="mt-2 text-base font-semibold text-ink">{item.cadence} Review</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-soft">{item.scope}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 flex flex-wrap gap-3">
          <Link href="/certify#courses" className="btn-primary">
            Browse all courses <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/certify/standards" className="btn">
            View training standards
          </Link>
          <Link href="/certify/legal/disclaimer" className="btn">
            Read training disclaimer
          </Link>
        </section>
      </div>
    </>
  );
}
