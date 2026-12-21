import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Flame, FlaskConical, HeartPulse, Utensils } from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";

export const metadata: Metadata = {
  title: "Printable Quick-Reference Cheat Sheets — OnboardOps Certify",
  description:
    "Printable quick-reference safety guides: CPR compression depth and ratios (Adult/Child/Infant), FDA internal cooking & cooling temperatures, Big 9 food allergens, Fire Extinguisher Classes A–K & PASS, and OSHA 16-Section SDS summary.",
};

const CPR_TABLE = [
  {
    group: "Adult (Puberty & older)",
    depth: "2 to 2.4 in (5–6 cm)",
    rate: "100–120 / min",
    ratio: "30:2 (1 or 2 rescuers)",
    technique: "2 hands on lower half of breastbone",
  },
  {
    group: "Child (1 yr to puberty)",
    depth: "About 2 in (5 cm) / 1/3 chest",
    rate: "100–120 / min",
    ratio: "30:2 (1 rescuer) · 15:2 (2 rescuers)",
    technique: "1 or 2 hands on lower half of breastbone",
  },
  {
    group: "Infant (< 1 year)",
    depth: "About 1.5 in (4 cm) / 1/3 chest",
    rate: "100–120 / min",
    ratio: "30:2 (1 rescuer) · 15:2 (2 rescuers)",
    technique: "2 fingers (1 rescuer) or 2 thumb-encircling hands (2 rescuers)",
  },
];

const COOK_TEMPS = [
  {
    food: "Poultry (chicken, turkey, duck), stuffed meats, reheated leftovers",
    temp: "165°F (74°C) for < 1 sec",
  },
  {
    food: "Ground meats (beef, pork, lamb), tenderized/injected meats, eggs held for service",
    temp: "155°F (68°C) for 17 sec",
  },
  {
    food: "Whole muscle cuts (steaks, pork chops, seafood, fish), eggs for immediate service",
    temp: "145°F (63°C) for 15 sec",
  },
  {
    food: "Fruits, vegetables, grains, and legumes cooked for hot holding",
    temp: "135°F (57°C)",
  },
  {
    food: "Two-stage cooling (TCS foods)",
    temp: "135°F → 70°F within 2 hrs, then 70°F → 41°F within 4 hrs (6 hrs total)",
  },
];

const BIG_NINE_ALLERGENS = [
  "Milk",
  "Eggs",
  "Fish (e.g., bass, flounder, cod)",
  "Crustacean shellfish (e.g., crab, lobster, shrimp)",
  "Tree nuts (e.g., almonds, walnuts, pecans)",
  "Peanuts",
  "Wheat",
  "Soybeans",
  "Sesame (added under the FASTER Act)",
];

const FIRE_CLASSES = [
  {
    cls: "Class A",
    fuel: "Ordinary combustibles (wood, paper, cloth, trash, plastics)",
    agent: "Water, foam, or multipurpose ABC dry chemical",
  },
  {
    cls: "Class B",
    fuel: "Flammable liquids & gases (gasoline, oil, grease, solvents)",
    agent: "CO2, dry chemical (BC / ABC), or foam (never water)",
  },
  {
    cls: "Class C",
    fuel: "Energized electrical equipment (panels, motors, wiring)",
    agent: "CO2 or dry chemical (non-conductive)",
  },
  {
    cls: "Class D",
    fuel: "Combustible metals (magnesium, titanium, sodium, potassium)",
    agent: "Dry powder extinguishing agent specific to metal",
  },
  {
    cls: "Class K",
    fuel: "Commercial kitchen cooking oils & deep-fat fryers",
    agent: "Wet chemical (potassium acetate) — saponification",
  },
];

const SDS_SECTIONS = [
  "1. Identification",
  "2. Hazard(s) Identification",
  "3. Composition / Ingredients",
  "4. First-Aid Measures",
  "5. Fire-Fighting Measures",
  "6. Accidental Release Measures",
  "7. Handling and Storage",
  "8. Exposure Controls / PPE",
  "9. Physical & Chemical Properties",
  "10. Stability and Reactivity",
  "11. Toxicological Information",
  "12. Ecological Information",
  "13. Disposal Considerations",
  "14. Transport Information",
  "15. Regulatory Information",
  "16. Other Information (Prep/Revision Date)",
];

export default function GuidesPage() {
  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <section className="max-w-3xl">
          <p className="eyebrow mono uppercase tracking-wider">Reference · Study &amp; Workplace</p>
          <h1 className="section-title mt-2 text-ink">
            Printable Quick-Reference Cheat Sheets
          </h1>
          <p className="lead mt-4">
            High-contrast, print-ready reference tables for CPR/BLS, FDA Food Code temperatures,
            Big 9 allergens, Fire Extinguisher classes, and OSHA 16-Section Safety Data Sheets.
          </p>
          <p className="no-print mt-3 text-[13px] text-soft">
            Tip: Press <kbd className="rounded border border-line bg-muted px-1.5 py-0.5 font-mono text-[12px] text-ink">Ctrl+P</kbd> (or{" "}
            <kbd className="rounded border border-line bg-muted px-1.5 py-0.5 font-mono text-[12px] text-ink">Cmd+P</kbd>) to print these guides cleanly.
          </p>
        </section>

        {/* 1. CPR Table */}
        <section aria-labelledby="cpr-guide" className="mt-12">
          <div className="flex items-center gap-2.5">
            <HeartPulse className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="cpr-guide" className="text-2xl font-semibold text-ink">
              1. CPR Compression Depth, Rate &amp; Ratio (ILCOR / AHA)
            </h2>
          </div>
          <div className="card mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead className="border-b border-line bg-muted text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Age Group</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Compression Depth</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Rate</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Ratio</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Hand Placement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {CPR_TABLE.map((row) => (
                  <tr key={row.group}>
                    <td className="px-4 py-3 font-medium text-ink">{row.group}</td>
                    <td className="px-4 py-3 font-mono text-[13px] text-ink">{row.depth}</td>
                    <td className="px-4 py-3 font-mono text-[13px] text-ink">{row.rate}</td>
                    <td className="px-4 py-3 text-accent font-medium">{row.ratio}</td>
                    <td className="px-4 py-3 text-soft">{row.technique}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 2. FDA Food Temps */}
        <section aria-labelledby="food-guide" className="mt-12">
          <div className="flex items-center gap-2.5">
            <Utensils className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="food-guide" className="text-2xl font-semibold text-ink">
              2. FDA Internal Cooking &amp; Cooling Temperatures
            </h2>
          </div>
          <p className="mt-2 text-[14px] text-soft">
            Temperature Danger Zone: <strong className="text-ink">41°F – 135°F (5°C – 57°C)</strong>. Keep hot foods at 135°F+ and cold foods at 41°F or below.
          </p>
          <div className="card mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead className="border-b border-line bg-muted text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Food / Process</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Minimum Internal Temperature / Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {COOK_TEMPS.map((row) => (
                  <tr key={row.food}>
                    <td className="px-4 py-3 text-ink">{row.food}</td>
                    <td className="px-4 py-3 font-mono text-[13px] font-medium text-accent">{row.temp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Big 9 Allergens */}
        <section aria-labelledby="allergen-guide" className="mt-12">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="allergen-guide" className="text-2xl font-semibold text-ink">
              3. Major Food Allergens (Big 9 · FALCPA &amp; FASTER Act)
            </h2>
          </div>
          <div className="card mt-4 p-6">
            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 text-[14px] text-ink">
              {BIG_NINE_ALLERGENS.map((allergen, idx) => (
                <li key={allergen} className="flex items-center gap-2.5 rounded-md border border-line bg-muted px-3 py-2">
                  <span className="mono text-[12px] font-semibold text-accent">0{idx + 1}</span>
                  <span>{allergen}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Fire Extinguisher Classes & PASS */}
        <section aria-labelledby="fire-guide" className="mt-12">
          <div className="flex items-center gap-2.5">
            <Flame className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="fire-guide" className="text-2xl font-semibold text-ink">
              4. Fire Extinguisher Classes (A–K) &amp; PASS Technique
            </h2>
          </div>
          <div className="card mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14px]">
              <thead className="border-b border-line bg-muted text-ink">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Class</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Fuel Source</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Recommended Agent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {FIRE_CLASSES.map((row) => (
                  <tr key={row.cls}>
                    <td className="whitespace-nowrap px-4 py-3 font-mono font-semibold text-accent">{row.cls}</td>
                    <td className="px-4 py-3 text-ink">{row.fuel}</td>
                    <td className="px-4 py-3 text-soft">{row.agent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card mt-4 grid gap-4 p-5 sm:grid-cols-4">
            <div>
              <p className="eyebrow mono">P — PULL</p>
              <p className="mt-1 text-[13px] text-soft">Pull the pin at the top of the extinguisher to break the tamper seal.</p>
            </div>
            <div>
              <p className="eyebrow mono">A — AIM</p>
              <p className="mt-1 text-[13px] text-soft">Aim the nozzle or hose low at the base of the fire from a safe distance.</p>
            </div>
            <div>
              <p className="eyebrow mono">S — SQUEEZE</p>
              <p className="mt-1 text-[13px] text-soft">Squeeze the handle slowly and evenly to discharge the extinguishing agent.</p>
            </div>
            <div>
              <p className="eyebrow mono">S — SWEEP</p>
              <p className="mt-1 text-[13px] text-soft">Sweep from side to side across the base of the fire until out.</p>
            </div>
          </div>
        </section>

        {/* 5. OSHA 16-Section SDS */}
        <section aria-labelledby="sds-guide" className="mt-12">
          <div className="flex items-center gap-2.5">
            <FlaskConical className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="sds-guide" className="text-2xl font-semibold text-ink">
              5. OSHA 16-Section Safety Data Sheet (SDS · 29 CFR 1910.1200)
            </h2>
          </div>
          <div className="card mt-4 p-6">
            <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-[13px] text-ink">
              {SDS_SECTIONS.map((sec) => (
                <li key={sec} className="rounded-md border border-line bg-muted px-3 py-2 font-medium">
                  {sec}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[13px] text-soft">
              Sections 1–11 and 16 are enforced by OSHA; Sections 12–15 cover ecological, disposal,
              transport, and regulatory data aligned with the UN Globally Harmonized System (GHS).
            </p>
          </div>
        </section>

        <section className="no-print mt-12 flex flex-wrap gap-3">
          <Link href="/certify#courses" className="btn-primary">
            Start a free course <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/certify/standards" className="btn">
            View full standards
          </Link>
        </section>
      </div>
    </>
  );
}
