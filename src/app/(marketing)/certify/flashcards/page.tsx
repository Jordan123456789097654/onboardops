"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCw,
  Shuffle,
  Layers,
  RotateCcw,
} from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";

type DeckCategory =
  | "All"
  | "CPR Ratios"
  | "FDA Cook Temps"
  | "Big 9 Allergens"
  | "PASS / RACE"
  | "OSHA SDS";

type Flashcard = {
  id: string;
  category: Exclude<DeckCategory, "All">;
  front: string;
  back: string;
  ref: string;
};

const FLASHCARDS: Flashcard[] = [
  // CPR Ratios
  {
    id: "cpr-1",
    category: "CPR Ratios",
    front: "Single-rescuer compression-to-ventilation ratio (Adult, Child, & Infant)",
    back: "30 compressions : 2 rescue breaths (30:2) across all age groups for a single rescuer.",
    ref: "ILCOR / AHA ECC Guidelines",
  },
  {
    id: "cpr-2",
    category: "CPR Ratios",
    front: "2-rescuer pediatric (Child & Infant) CPR compression-to-ventilation ratio",
    back: "15 compressions : 2 rescue breaths (15:2) when two trained rescuers are present for a child or infant.",
    ref: "AHA BLS Provider",
  },
  {
    id: "cpr-3",
    category: "CPR Ratios",
    front: "Target chest compression rate & Chest Compression Fraction (CCF)",
    back: "100 to 120 compressions per minute, with a Chest Compression Fraction > 80% and pauses < 10 seconds.",
    ref: "ILCOR / AHA ECC Guidelines",
  },
  {
    id: "cpr-4",
    category: "CPR Ratios",
    front: "Chest compression depths for Adult, Child, and Infant",
    back: "Adult: 2.0–2.4 in (5–6 cm) · Child: ~2 in (5 cm, 1/3 AP depth) · Infant: ~1.5 in (4 cm, 1/3 AP depth).",
    ref: "ILCOR / AHA ECC Guidelines",
  },
  {
    id: "cpr-5",
    category: "CPR Ratios",
    front: "When to use pediatric AED pads / attenuator key",
    back: "For children under 8 years old or weighing less than 55 lbs (25 kg). If unavailable, use adult pads in anterior-posterior position so pads never touch.",
    ref: "AHA / ILCOR AED Guidelines",
  },

  // FDA Cook Temps
  {
    id: "fda-1",
    category: "FDA Cook Temps",
    front: "Minimum internal cooking temperature for Poultry (chicken, turkey, duck) & Stuffed Meats",
    back: "165°F (74°C) for at least 15 seconds. Also applies to reheating previously cooked TCS foods.",
    ref: "FDA Food Code 3-401.11",
  },
  {
    id: "fda-2",
    category: "FDA Cook Temps",
    front: "Minimum internal cooking temperature for Ground Meats (beef, pork) & Injected Meats",
    back: "155°F (68°C) for at least 17 seconds (or 158°F instantaneous).",
    ref: "FDA Food Code 3-401.11",
  },
  {
    id: "fda-3",
    category: "FDA Cook Temps",
    front: "Minimum internal cooking temperature for Seafood, Steaks/Chops, & Eggs for immediate service",
    back: "145°F (63°C) for at least 15 seconds (whole roasts: 145°F held for 4 minutes).",
    ref: "FDA Food Code 3-401.11",
  },
  {
    id: "fda-4",
    category: "FDA Cook Temps",
    front: "Temperature Danger Zone & Hot/Cold Holding thresholds",
    back: "Danger Zone: 41°F–135°F (5°C–57°C). Hold cold TCS foods at <= 41°F and hot TCS foods at >= 135°F.",
    ref: "FDA Food Code 3-501.16",
  },
  {
    id: "fda-5",
    category: "FDA Cook Temps",
    front: "Two-stage cooling rule for cooked TCS foods",
    back: "Cool from 135°F to 70°F within 2 hours, and from 70°F to 41°F within an additional 4 hours (6 hours total).",
    ref: "FDA Food Code 3-501.14",
  },

  // Big 9 Allergens
  {
    id: "alg-1",
    category: "Big 9 Allergens",
    front: "Name all 9 Major Food Allergens (FALCPA + FASTER Act)",
    back: "Milk, Eggs, Fish, Crustacean Shellfish, Tree Nuts, Peanuts, Wheat, Soybeans, and Sesame (added Jan 1, 2023).",
    ref: "FALCPA & FASTER Act",
  },
  {
    id: "alg-2",
    category: "Big 9 Allergens",
    front: "Cross-contact vs. Cross-contamination",
    back: "Cross-contact transfers allergen proteins (which cooking CANNOT destroy). Cross-contamination transfers pathogens (bacteria/viruses).",
    ref: "FDA Food Allergen Guidance",
  },
  {
    id: "alg-3",
    category: "Big 9 Allergens",
    front: "First-line emergency treatment for anaphylaxis",
    back: "Administer an epinephrine auto-injector immediately into the outer mid-thigh (vastus lateralis) and call 911.",
    ref: "AHA / ILCOR First Aid",
  },
  {
    id: "alg-4",
    category: "Big 9 Allergens",
    front: "Safe kitchen workflow when preparing an allergen-free order",
    back: "Wash hands, put on fresh gloves, use dedicated/sanitized utensils & prep surfaces, cook in clean oil/pans, and deliver separately.",
    ref: "ServSafe / FDA Food Code",
  },

  // PASS / RACE
  {
    id: "fire-1",
    category: "PASS / RACE",
    front: "What does the RACE fire response acronym stand for?",
    back: "R = Rescue anyone in immediate danger · A = Alarm (pull alarm / call 911) · C = Contain (close doors/windows) · E = Extinguish (if small/safe) or Evacuate.",
    ref: "OSHA 29 CFR 1910.157 / NFPA",
  },
  {
    id: "fire-2",
    category: "PASS / RACE",
    front: "What does the PASS fire extinguisher technique stand for?",
    back: "P = Pull the pin · A = Aim low at the base of the fire · S = Squeeze the lever · S = Sweep side to side.",
    ref: "NFPA 10 / OSHA 1910.157",
  },
  {
    id: "fire-3",
    category: "PASS / RACE",
    front: "Which fire extinguisher class is required for commercial kitchen cooking oils & grease?",
    back: "Class K (wet chemical). NEVER use water or Class A extinguishers on grease fires—water causes violent splatter.",
    ref: "NFPA 10 / OSHA",
  },
  {
    id: "fire-4",
    category: "PASS / RACE",
    front: "Fire Classes A, B, C, and D at a glance",
    back: "Class A: Ordinary combustibles (wood/paper) · Class B: Flammable liquids/gases · Class C: Energized electrical · Class D: Combustible metals.",
    ref: "NFPA 10",
  },

  // OSHA SDS
  {
    id: "sds-1",
    category: "OSHA SDS",
    front: "How many standardized sections must every GHS Safety Data Sheet (SDS) have?",
    back: "16 standardized sections (Sections 1–11 & 16 enforced by OSHA; Sections 12–15 cover ecological/disposal/transport/regulatory info).",
    ref: "OSHA 29 CFR 1910.1200 (HazCom)",
  },
  {
    id: "sds-2",
    category: "OSHA SDS",
    front: "Which SDS sections cover First-Aid Measures and Exposure Controls / PPE?",
    back: "Section 4 = First-Aid Measures · Section 8 = Exposure Controls / Personal Protection (PPE) · Section 2 = Hazard(s) Identification.",
    ref: "OSHA HazCom Standard",
  },
  {
    id: "sds-3",
    category: "OSHA SDS",
    front: "What are the two GHS Signal Words on chemical labels, and which is more severe?",
    back: "\"Danger\" (more severe hazards) and \"Warning\" (less severe hazards). Only one signal word appears on a label.",
    ref: "OSHA 29 CFR 1910.1200",
  },
  {
    id: "sds-4",
    category: "OSHA SDS",
    front: "How long should you flush eyes/skin at an emergency eyewash station after a chemical splash?",
    back: "At least 15 continuous minutes with clean, tepid water while holding eyelids open, then seek medical evaluation with the SDS.",
    ref: "ANSI Z358.1 / OSHA 1910.151",
  },
];

const CATEGORIES: DeckCategory[] = [
  "All",
  "CPR Ratios",
  "FDA Cook Temps",
  "Big 9 Allergens",
  "PASS / RACE",
  "OSHA SDS",
];

export default function FlashcardsPage() {
  const [category, setCategory] = useState<DeckCategory>("All");
  const [cards, setCards] = useState<Flashcard[]>(FLASHCARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<Set<string>>(() => new Set());

  const filtered = useMemo(
    () => (category === "All" ? cards : cards.filter((c) => c.category === category)),
    [cards, category]
  );

  const safeIndex = Math.min(index, Math.max(0, filtered.length - 1));
  const current = filtered[safeIndex];

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [category]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === "Space") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === "ArrowRight") {
        setFlipped(false);
        setIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.code === "ArrowLeft") {
        setFlipped(false);
        setIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [filtered.length]);

  function handleShuffle() {
    const copy = [...FLASHCARDS];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setCards(copy);
    setIndex(0);
    setFlipped(false);
  }

  function toggleMastered(id: string) {
    setMastered((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const masteredInDeck = filtered.filter((c) => mastered.has(c.id)).length;

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow mono">Interactive Study Deck</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Certification Flashcards
            </h1>
            <p className="mt-2 text-sm text-soft">
              Drill high-yield exam numbers and protocols: CPR ratios, FDA cook temps, Big 9 allergens, PASS/RACE, and OSHA SDS.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={handleShuffle} className="btn">
              <Shuffle className="h-3.5 w-3.5" /> Shuffle
            </button>
            <button
              type="button"
              onClick={() => {
                setMastered(new Set());
                setFlipped(false);
                setIndex(0);
              }}
              className="btn"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-accent bg-accent text-accent-fg"
                    : "border-line bg-surface text-soft hover:bg-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="card mt-6 p-4">
          <div className="flex items-center justify-between text-xs font-medium text-soft">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-accent" />
              Card {filtered.length ? safeIndex + 1 : 0} of {filtered.length}
            </span>
            <span>
              Mastered in deck: <strong className="text-ink">{masteredInDeck}</strong> / {filtered.length}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-emerald-600 transition-all duration-300"
              style={{
                width: `${filtered.length ? (masteredInDeck / filtered.length) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        {/* Interactive Flip Card */}
        {current && (
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-label={flipped ? "Show question front" : "Flip card to reveal answer"}
              className={`card group relative flex min-h-[260px] w-full flex-col justify-between p-8 text-left shadow-sm transition-all hover:border-accent/60 ${
                flipped ? "bg-muted/60" : "bg-surface"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="badge border-line bg-muted text-soft">
                  {current.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent">
                  <RotateCw className="h-3.5 w-3.5" />
                  {flipped ? "Answer (Click or Space to flip)" : "Prompt (Click or Space to flip)"}
                </span>
              </div>

              <div className="my-6">
                {!flipped ? (
                  <p className="text-xl font-semibold leading-snug text-ink sm:text-2xl">
                    {current.front}
                  </p>
                ) : (
                  <div className="space-y-3">
                    <p className="text-lg font-medium leading-relaxed text-ink sm:text-xl">
                      {current.back}
                    </p>
                    <p className="mono text-xs text-soft">Reference: {current.ref}</p>
                  </div>
                )}
              </div>

              <div className="flex w-full items-center justify-between text-xs text-soft">
                <span>Use ← / → keys to navigate · Space to flip</span>
                {mastered.has(current.id) && (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Mastered
                  </span>
                )}
              </div>
            </button>

            {/* Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i - 1 + filtered.length) % filtered.length);
                  }}
                  className="btn !h-10 !px-4"
                >
                  <ArrowLeft className="h-4 w-4" /> Previous
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i + 1) % filtered.length);
                  }}
                  className="btn !h-10 !px-4"
                >
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleMastered(current.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors ${
                  mastered.has(current.id)
                    ? "border-emerald-500 bg-emerald-50 text-emerald-800"
                    : "border-line bg-surface text-ink hover:bg-muted"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {mastered.has(current.id) ? "Mastered" : "Mark as Mastered"}
              </button>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5">
          <div>
            <p className="text-sm font-semibold text-ink">Ready for the real exam?</p>
            <p className="text-xs text-soft">
              Complete the study modules in any course and print your verifiable certificate for free.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/certify/scenarios" className="btn">
              Try Scenarios
            </Link>
            <Link href="/certify#courses" className="btn-primary">
              Browse Courses →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
