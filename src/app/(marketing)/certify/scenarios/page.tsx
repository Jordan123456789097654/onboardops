"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  XCircle,
} from "lucide-react";
import { CertifySubnav } from "@/components/certify/subnav";

type Choice = {
  id: string;
  label: string;
  isOptimal: boolean;
  feedback: string;
  nextStepId?: string;
};

type ScenarioStep = {
  id: string;
  situation: string;
  prompt: string;
  choices: Choice[];
};

type Scenario = {
  id: string;
  title: string;
  category: string;
  courseSlug: string;
  courseTitle: string;
  summary: string;
  startStepId: string;
  steps: Record<string, ScenarioStep>;
};

const SCENARIOS: Scenario[] = [
  {
    id: "cardiac-arrest",
    title: "Unresponsive Coworker in the Warehouse",
    category: "CPR & AED",
    courseSlug: "cpr-aed",
    courseTitle: "CPR & AED Certification",
    summary:
      "A colleague collapses near a loading bay. Practice scene safety, agonal gasp recognition, EMS activation, and AED deployment.",
    startStepId: "step-1",
    steps: {
      "step-1": {
        id: "step-1",
        situation:
          "You see a coworker lying motionless beside a forklift. A small puddle of water is nearby, and the forklift engine is off.",
        prompt: "What is your very first action?",
        choices: [
          {
            id: "c1",
            label: "Run straight to the victim and start chest compressions immediately.",
            isOptimal: false,
            feedback:
              "Hold on! Before approaching any victim, you must survey the scene for hazards (traffic, electrical hazards, spills). An injured rescuer cannot help.",
          },
          {
            id: "c2",
            label: "Check the scene for hazards, then tap the shoulders and shout, 'Are you okay?' while scanning for normal breathing for 5–10 seconds.",
            isOptimal: true,
            feedback:
              "Correct! Scene safety comes first, followed by checking responsiveness and normal breathing for 5–10 seconds.",
            nextStepId: "step-2",
          },
          {
            id: "c3",
            label: "Give two rescue breaths first to see if they wake up.",
            isOptimal: false,
            feedback:
              "Do not deliver rescue breaths before assessing scene safety, responsiveness, and breathing.",
          },
        ],
      },
      "step-2": {
        id: "step-2",
        situation:
          "The coworker does not respond. Every few seconds they make an irregular, snorting gasp, but their chest is not rising normally.",
        prompt: "How do you interpret this breathing, and what do you do next?",
        choices: [
          {
            id: "c1",
            label: "They are breathing on their own—place them in the recovery position and wait.",
            isOptimal: false,
            feedback:
              "Danger! Irregular snorting or gasping (agonal gasps) is NOT normal breathing—it is a sign of cardiac arrest.",
          },
          {
            id: "c2",
            label: "Treat agonal gasps as cardiac arrest: point to a bystander to call 911 and bring the AED, and begin chest compressions immediately.",
            isOptimal: true,
            feedback:
              "Spot on! Agonal gasps occur in up to 40% of early cardiac arrests. Directing a specific bystander ensures 911 and the AED are activated without delay.",
            nextStepId: "step-3",
          },
          {
            id: "c3",
            label: "Spend 2 minutes checking for a carotid pulse before calling 911.",
            isOptimal: false,
            feedback:
              "Never delay 911 or compressions for more than 10 seconds.",
          },
        ],
      },
      "step-3": {
        id: "step-3",
        situation:
          "A bystander arrives with the AED while you are compressing at 100–120/min (2–2.4 in deep). The victim's chest is damp from sweat and the nearby puddle.",
        prompt: "What is the safest way to apply the AED pads?",
        choices: [
          {
            id: "c1",
            label: "Apply pads directly over the wet chest so you don't waste time.",
            isOptimal: false,
            feedback:
              "Unsafe! Water conducts electricity and prevents pads from adhering properly, risking burns or ineffective shocks.",
          },
          {
            id: "c2",
            label: "Move the victim out of the puddle if needed, dry the chest with a towel, place pads upper-right & lower-left, and shout 'Clear!' before analysis/shock.",
            isOptimal: true,
            feedback:
              "Excellent! Drying the chest, proper anterior-lateral pad placement, and clearing everyone before rhythm analysis/shock keeps everyone safe.",
            nextStepId: "complete",
          },
          {
            id: "c3",
            label: "Stop compressions for 60 seconds while waiting for EMS to arrive.",
            isOptimal: false,
            feedback:
              "Minimize interruptions to under 10 seconds! Resume compressions immediately after any shock or 'No shock advised' prompt.",
          },
        ],
      },
    },
  },
  {
    id: "anaphylaxis-kitchen",
    title: "Severe Allergic Reaction in the Dining Room",
    category: "Food Allergens & First Aid",
    courseSlug: "allergen-awareness",
    courseTitle: "Food Allergen Awareness",
    summary:
      "A guest develops hives and wheezing minutes after eating a stir-fry dish. Practice Big 9 allergen response and epinephrine administration.",
    startStepId: "step-1",
    steps: {
      "step-1": {
        id: "step-1",
        situation:
          "A guest who ordered a 'nut-free' stir-fry suddenly has facial swelling, hives, and audible wheezing. They say their throat feels tight.",
        prompt: "What do you do first?",
        choices: [
          {
            id: "c1",
            label: "Offer them a glass of water and wait 15 minutes to see if symptoms fade.",
            isOptimal: false,
            feedback:
              "Critical delay! Throat tightness and wheezing indicate anaphylaxis, which can rapidly close the airway.",
          },
          {
            id: "c2",
            label: "Call 911 immediately and assist with (or administer) an epinephrine auto-injector into the outer mid-thigh.",
            isOptimal: true,
            feedback:
              "Correct! Epinephrine into the outer mid-thigh (vastus lateralis) is the first-line life-saving treatment for anaphylaxis, alongside calling 911.",
            nextStepId: "step-2",
          },
          {
            id: "c3",
            label: "Give an over-the-counter antihistamine pill instead of epinephrine.",
            isOptimal: false,
            feedback:
              "Antihistamines are too slow for airway swelling and never replace epinephrine in anaphylaxis.",
          },
        ],
      },
      "step-2": {
        id: "step-2",
        situation:
          "911 is en route and epinephrine has been administered. Back in the kitchen, the chef realizes sesame oil was used in the same wok without washing it.",
        prompt: "Why did this reaction happen, and how should the kitchen prevent it?",
        choices: [
          {
            id: "c1",
            label: "High heat in the wok should have killed the allergen—this must be a coincidence.",
            isOptimal: false,
            feedback:
              "Incorrect! Cooking heat destroys bacteria, NOT allergen proteins. Sesame is one of the Big 9 major food allergens.",
          },
          {
            id: "c2",
            label: "This was allergen cross-contact; allergen orders require dedicated/sanitized cookware, fresh gloves, and clean oil.",
            isOptimal: true,
            feedback:
              "Exactly right! Cross-contact transfers allergen proteins (like sesame, a Big 9 allergen) that heat cannot destroy.",
            nextStepId: "complete",
          },
          {
            id: "c3",
            label: "Wiping the wok with a dry towel between orders is sufficient.",
            isOptimal: false,
            feedback:
              "Dry wiping leaves behind allergen residue. Full wash, rinse, sanitize, and fresh utensils/gloves are required.",
          },
        ],
      },
    },
  },
  {
    id: "kitchen-fire",
    title: "Commercial Kitchen Fryer Flare-Up",
    category: "Fire Safety (RACE / PASS)",
    courseSlug: "fire-safety-evacuation",
    courseTitle: "Fire Safety & Emergency Evacuation",
    summary:
      "Hot oil ignites in a commercial fryer. Decide between water, Class A, or Class K suppression and execute RACE/PASS.",
    startStepId: "step-1",
    steps: {
      "step-1": {
        id: "step-1",
        situation:
          "Flames suddenly erupt from a deep-fat fryer on the cookline. The overhead hood suppression hasn't triggered yet.",
        prompt: "What is your immediate response using RACE?",
        choices: [
          {
            id: "c1",
            label: "Grab a bucket of water from the prep sink and throw it onto the fryer.",
            isOptimal: false,
            feedback:
              "NEVER use water on a grease fire! Water flashes to steam instantly, throwing burning oil across the kitchen.",
          },
          {
            id: "c2",
            label: "Alert/Rescue nearby staff, pull the fire alarm / activate the hood suppression system, and use a Class K extinguisher only if safe with a clear exit behind you.",
            isOptimal: true,
            feedback:
              "Correct! Following RACE (Rescue, Alarm, Contain, Extinguish/Evacuate) and using Class K (wet chemical) for cooking oils is the safe protocol.",
            nextStepId: "step-2",
          },
          {
            id: "c3",
            label: "Use a standard Class A water-based extinguisher.",
            isOptimal: false,
            feedback:
              "Class A extinguishers are for wood/paper and will spread a Class K cooking-oil fire.",
          },
        ],
      },
      "step-2": {
        id: "step-2",
        situation:
          "You have a Class K extinguisher in hand and a clear exit path behind you.",
        prompt: "What is the correct PASS sequence to operate the extinguisher?",
        choices: [
          {
            id: "c1",
            label: "Pull the pin, Aim high at the top of the flames, Squeeze, and Spray in one spot.",
            isOptimal: false,
            feedback:
              "Aiming at the top of the flames misses the fuel source. Always aim at the base of the fire and sweep side to side.",
          },
          {
            id: "c2",
            label: "Pull the pin, Aim low at the base of the fire, Squeeze the lever, and Sweep side to side.",
            isOptimal: true,
            feedback:
              "Spot on! Pull, Aim, Squeeze, Sweep—and evacuate immediately if the fire does not go out.",
            nextStepId: "complete",
          },
        ],
      },
    },
  },
  {
    id: "cooler-outage",
    title: "Walk-In Cooler Power Outage",
    category: "Food Safety & Temperature Control",
    courseSlug: "food-handler",
    courseTitle: "Food Handler & Safety",
    summary:
      "Your restaurant's walk-in cooler lost power overnight. Apply FDA Food Code 41°F and Time/Temperature Control for Safety (TCS) rules.",
    startStepId: "step-1",
    steps: {
      "step-1": {
        id: "step-1",
        situation:
          "You arrive at 7:00 AM to find the walk-in cooler off. A calibrated probe thermometer shows raw chicken breast inside at 51°F. Nobody knows when the power went out.",
        prompt: "What should you do with the raw chicken?",
        choices: [
          {
            id: "c1",
            label: "Cook it immediately to 165°F—cooking will make it safe to serve.",
            isOptimal: false,
            feedback:
              "Unsafe! When TCS food sits above 41°F for an unknown duration (> 4 hours possible), heat-stable bacterial toxins may already be present.",
          },
          {
            id: "c2",
            label: "Discard the chicken and log the corrective action, because it is above 41°F for an unknown duration.",
            isOptimal: true,
            feedback:
              "Correct! TCS foods held in the Temperature Danger Zone (41°F–135°F) for more than 4 hours—or an unknown time—must be discarded.",
            nextStepId: "complete",
          },
          {
            id: "c3",
            label: "Move it to the freezer to chill it back down below 41°F.",
            isOptimal: false,
            feedback:
              "Freezing stops growth but does not destroy bacteria or toxins that already multiplied.",
          },
        ],
      },
    },
  },
];

export default function ScenariosPage() {
  const [selectedId, setSelectedId] = useState(SCENARIOS[0].id);
  const [stepId, setStepId] = useState(SCENARIOS[0].startStepId);
  const [lastFeedback, setLastFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [completedScenarios, setCompletedScenarios] = useState<Set<string>>(() => new Set());

  const scenario = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];
  const isComplete = stepId === "complete";
  const currentStep = !isComplete ? scenario.steps[stepId] : null;

  function selectScenario(s: Scenario) {
    setSelectedId(s.id);
    setStepId(s.startStepId);
    setLastFeedback(null);
    setMistakes(0);
  }

  function handleChoice(choice: Choice) {
    if (choice.isOptimal) {
      setLastFeedback({ ok: true, message: choice.feedback });
      if (choice.nextStepId === "complete") {
        setCompletedScenarios((prev) => new Set(prev).add(scenario.id));
        setStepId("complete");
      } else if (choice.nextStepId) {
        setStepId(choice.nextStepId);
      }
    } else {
      setMistakes((m) => m + 1);
      setLastFeedback({ ok: false, message: choice.feedback });
    }
  }

  return (
    <>
      <CertifySubnav />
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="max-w-2xl">
          <p className="eyebrow mono">Branching Simulator</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            &ldquo;What Do You Do Next?&rdquo; Scenarios
          </h1>
          <p className="mt-2 text-sm text-soft">
            Practice real-world emergency, allergen, fire, and food-safety decisions before taking your certification exam.
          </p>
        </div>

        {/* Scenario Selector */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SCENARIOS.map((s) => {
            const active = s.id === scenario.id;
            const done = completedScenarios.has(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectScenario(s)}
                className={`card flex flex-col justify-between p-4 text-left transition-colors ${
                  active
                    ? "border-accent bg-accent/5 ring-1 ring-accent"
                    : "hover:bg-muted/60"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                      {s.category}
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-ink">{s.title}</p>
                </div>
                <p className="mt-2 text-xs text-soft line-clamp-2">{s.summary}</p>
              </button>
            );
          })}
        </div>

        {/* Active Scenario Stage */}
        <div className="card mt-8 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <div>
              <span className="badge border-line bg-muted text-soft">{scenario.category}</span>
              <h2 className="mt-2 text-xl font-semibold text-ink">{scenario.title}</h2>
            </div>
            <button
              type="button"
              onClick={() => selectScenario(scenario)}
              className="btn"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Restart Scenario
            </button>
          </div>

          {lastFeedback && (
            <div
              aria-live="polite"
              className={`mt-5 flex items-start gap-3 rounded-lg border p-4 text-sm ${
                lastFeedback.ok
                  ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                  : "border-rose-300 bg-rose-50 text-rose-950"
              }`}
            >
              {lastFeedback.ok ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
              )}
              <div>
                <p className="font-semibold">
                  {lastFeedback.ok ? "Safe Decision" : "Unsafe Choice — Try Again"}
                </p>
                <p className="mt-0.5 leading-relaxed">{lastFeedback.message}</p>
              </div>
            </div>
          )}

          {isComplete ? (
            <div className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50/70 p-6 text-emerald-950">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                <div>
                  <h3 className="text-lg font-bold text-emerald-900">Scenario Completed!</h3>
                  <p className="mt-1 text-sm leading-relaxed">
                    You navigated <strong>{scenario.title}</strong> with{" "}
                    <strong>{mistakes}</strong> {mistakes === 1 ? "misstep" : "missteps"}.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/certify/course/${scenario.courseSlug}`}
                      className="btn-primary !h-10 !px-5"
                    >
                      Take {scenario.courseTitle} →
                    </Link>
                    <button
                      type="button"
                      onClick={() => selectScenario(scenario)}
                      className="btn !h-10 !px-4"
                    >
                      Replay Scenario
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : currentStep ? (
            <div className="mt-6 space-y-5">
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-4 text-sm text-amber-950">
                <div className="flex items-center gap-2 font-semibold text-amber-900">
                  <ShieldAlert className="h-4 w-4 text-amber-700" />
                  <span>Situation</span>
                </div>
                <p className="mt-1.5 leading-relaxed">{currentStep.situation}</p>
              </div>

              <div>
                <p className="flex items-center gap-2 text-base font-semibold text-ink">
                  <AlertTriangle className="h-4 w-4 text-accent" />
                  {currentStep.prompt}
                </p>
                <div className="mt-3 space-y-2.5">
                  {currentStep.choices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleChoice(choice)}
                      className="flex w-full items-center justify-between gap-3 rounded-lg border border-line bg-surface p-4 text-left text-sm font-medium text-ink transition-colors hover:border-accent hover:bg-muted/60"
                    >
                      <span>{choice.label}</span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-soft" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
