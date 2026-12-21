import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, FileWarning, Shield } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";

export const metadata: Metadata = {
  title: "Standards & Guidelines — OnboardOps Certify",
  description:
    "How OnboardOps Certify aligns with ILCOR, AHA/ECC, OSHA (29 CFR 1910.1030, 1910.151, 1910.1200, 1910.147, 1910.157), FDA Food Code / HACCP, and FALCPA/FASTER Act.",
};

const RESUSCITATION_STANDARDS = [
  {
    code: "ILCOR Consensus",
    title: "International Liaison Committee on Resuscitation",
    detail:
      "Core resuscitation science including compression depth (2–2.4 inches / 5–6 cm for adults), rate (100–120 compressions/min), full chest recoil, minimizing interruptions, and early defibrillation.",
  },
  {
    code: "AHA / ECC Guidelines",
    title: "American Heart Association & Emergency Cardiovascular Care",
    detail:
      "Adult, child, and infant Chains of Survival, 30:2 single-rescuer compression-to-ventilation ratios, AED pad placement and safety checks, airway obstruction relief, and team-based BLS concepts.",
  },
];

const OSHA_STANDARDS = [
  {
    cfr: "29 CFR 1910.1030",
    name: "Bloodborne Pathogens (BBP)",
    scope:
      "Universal precautions, Exposure Control Plans, engineering and work practice controls, personal protective equipment (PPE), regulated waste, Hepatitis B vaccination awareness, and post-exposure evaluation.",
  },
  {
    cfr: "29 CFR 1910.151",
    name: "Medical Services & First Aid",
    scope:
      "Workplace first-aid readiness, bleeding and shock management, burns, fractures, sudden illness recognition, and emergency medical response when professional medical care is not immediately nearby.",
  },
  {
    cfr: "29 CFR 1910.1200",
    name: "Hazard Communication (HazCom / GHS)",
    scope:
      "Globally Harmonized System (GHS) pictograms, signal words, container labeling, 16-section Safety Data Sheets (SDS), and employee right-to-know chemical safety.",
  },
  {
    cfr: "29 CFR 1910.147",
    name: "Control of Hazardous Energy (Lockout/Tagout)",
    scope:
      "Recognizing energy-isolating devices, authorized vs. affected employee roles, zero-energy verification, and LOTO procedures during equipment servicing and maintenance.",
  },
  {
    cfr: "29 CFR 1910.157",
    name: "Portable Fire Extinguishers",
    scope:
      "Fire classes (A, B, C, D, K), extinguisher selection, PASS technique (Pull, Aim, Squeeze, Sweep), incipient-stage firefighting limits, and safe evacuation priorities.",
  },
];

const FOOD_STANDARDS = [
  {
    code: "FDA Food Code & HACCP",
    title: "Foodborne Illness Prevention & Critical Control Points",
    detail:
      "Time/Temperature Control for Safety (TCS) foods, the temperature danger zone (41°F–135°F), safe cooking/cooling/reheating temperatures, personal hygiene, handwashing, and Hazard Analysis Critical Control Point (HACCP) monitoring.",
  },
  {
    code: "FALCPA & FASTER Act",
    title: "Major Food Allergens (Big 9)",
    detail:
      "Identification and cross-contact prevention for the nine major allergens recognized under U.S. federal law: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans, and sesame.",
  },
];

export default function StandardsPage() {
  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <section className="max-w-3xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
            Standards &amp; Guidelines
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Evidence-based curriculum aligned with national safety standards.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-soft">
            Every module and exam question on OnboardOps Certify is structured around published
            resuscitation science, federal workplace safety regulations, and food protection codes.
          </p>
        </section>

        {/* Resuscitation & Emergency Care */}
        <section className="mt-12">
          <div className="mb-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
              01 · Resuscitation &amp; Emergency Care
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              ILCOR &amp; AHA/ECC Guidelines
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {RESUSCITATION_STANDARDS.map((item) => (
              <div
                key={item.code}
                className="card p-6 shadow-sm"
              >
                <p className="font-mono text-xs font-semibold text-blue-600">{item.code}</p>
                <h3 className="mt-1.5 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* OSHA Workplace Standards */}
        <section className="mt-14">
          <div className="mb-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
              02 · Federal Workplace Safety
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              OSHA 29 CFR Part 1910 Alignment
            </h2>
          </div>

          <div className="card divide-y divide-line overflow-hidden shadow-sm">
            {OSHA_STANDARDS.map((std) => (
              <div key={std.cfr} className="grid gap-3 p-6 md:grid-cols-12 md:items-start">
                <div className="md:col-span-4">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-blue-50 px-2.5 py-1 font-mono text-xs font-semibold text-blue-700">
                    <Shield className="h-3.5 w-3.5" />
                    OSHA {std.cfr}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-ink">{std.name}</h3>
                </div>
                <p className="text-sm leading-relaxed text-soft md:col-span-8">{std.scope}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Food Safety & Allergens */}
        <section className="mt-14">
          <div className="mb-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
              03 · Food Protection &amp; Allergens
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              FDA Food Code, HACCP &amp; Big 9 Allergens
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {FOOD_STANDARDS.map((item) => (
              <div
                key={item.code}
                className="card p-6 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-blue-600" />
                  <p className="font-mono text-xs font-semibold text-blue-600">{item.code}</p>
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-soft">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Important Scope Notice */}
        <section className="mt-14 rounded-xl border border-amber-200 bg-amber-50/70 p-6">
          <div className="flex items-start gap-3">
            <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <h2 className="text-base font-semibold text-zinc-950">
                Independent Educational Alignment Notice
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
                OnboardOps Certify is an independent educational platform and is not affiliated with,
                endorsed by, or a training center of the American Heart Association (AHA), ILCOR,
                OSHA, or the FDA. Online courses cover cognitive knowledge only and do not include an
                in-person skills check. Always confirm with your employer or state licensing authority
                whether an online-only certificate meets your specific job requirements.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/certify/legal/disclaimer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-900 underline-offset-2 hover:underline"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Read full Certification Disclaimer
                </Link>
                <Link
                  href="/certify#courses"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 underline-offset-2 hover:underline"
                >
                  Browse courses <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
