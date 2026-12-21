import { PDFDocument, PDFFont, PDFPage, RGB, StandardFonts, rgb } from "pdf-lib";
import { Course, CourseCategory, getCourse } from "@/lib/certify/courses";
import { getRecommendedEquipment } from "@/lib/certify/equipment";

export const dynamic = "force-dynamic";

const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN_X = 46;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 520
const TOP_Y = 732;
const BOTTOM_Y = 54;

const NAVY = rgb(15 / 255, 43 / 255, 91 / 255);
const BLUE = rgb(29 / 255, 78 / 255, 216 / 255);
const INK = rgb(24 / 255, 24 / 255, 27 / 255);
const SOFT = rgb(82 / 255, 82 / 255, 91 / 255);
const MUTED = rgb(161 / 255, 161 / 255, 170 / 255);
const BORDER = rgb(212 / 255, 212 / 255, 216 / 255);
const BG_LIGHT = rgb(244 / 255, 244 / 255, 245 / 255);
const BG_BLUE = rgb(239 / 255, 246 / 255, 255 / 255);
const GREEN = rgb(21 / 255, 128 / 255, 61 / 255);
const BG_GREEN = rgb(240 / 255, 253 / 255, 244 / 255);
const AMBER = rgb(180 / 255, 83 / 255, 9 / 255);
const BG_AMBER = rgb(255 / 255, 251 / 255, 235 / 255);
const WHITE = rgb(1, 1, 1);

function sanitizeWinAnsi(input: string): string {
  return (input || "")
    .replace(/\u2014/g, "--")
    .replace(/\u2013/g, "-")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\u2022/g, "*")
    .replace(/\u00B7/g, "-")
    .replace(/\u2265/g, ">=")
    .replace(/\u2264/g, "<=")
    .replace(/\u2192/g, "->")
    .replace(/\u2190/g, "<-")
    .replace(/\u00D7/g, "x")
    .replace(/\u00B0/g, " deg ")
    .replace(/\u2122/g, "(TM)")
    .replace(/\u00AE/g, "(R)")
    .replace(/\u00A9/g, "(c)")
    .replace(/\u2026/g, "...")
    .replace(/\u00A0/g, " ")
    .replace(/[^\x20-\x7E\n\r\t]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const clean = sanitizeWinAnsi(text);
  if (!clean) return [""];
  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      if (font.widthOfTextAtSize(word, size) <= maxWidth) {
        current = word;
      } else {
        // Hard break very long tokens (e.g. URLs)
        let slice = "";
        for (const ch of word) {
          if (font.widthOfTextAtSize(slice + ch, size) <= maxWidth) {
            slice += ch;
          } else {
            if (slice) lines.push(slice);
            slice = ch;
          }
        }
        current = slice;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

type LabStation = {
  title: string;
  duration: string;
  setup: string;
  scenarioPrompt: string;
  criticalActions: string[];
  debriefQuestions: string[];
};

function getLabStations(category: CourseCategory): LabStation[] {
  if (category === "Food Safety") {
    return [
      {
        title: "Station 1: Handwashing & Cross-Contamination Prevention",
        duration: "15 Minutes",
        setup: "Handwashing sink or Glo Germ UV station, soap, paper towels, single-use gloves, color-coded cutting boards (red/green/yellow).",
        scenarioPrompt: "A prep cook transitions from portioning raw poultry to slicing ready-to-eat salad greens during a busy lunch rush.",
        criticalActions: [
          "Wet hands with warm running water (>=100 deg F / 38 deg C) and apply soap.",
          "Scrub hands, wrists, between fingers, and under fingernails for at least 15-20 seconds (total wash >=20 seconds).",
          "Rinse thoroughly, dry with single-use paper towel, and use towel to turn off faucet.",
          "Don fresh single-use gloves without touching outer surfaces; change cutting board and sanitized knife before handling RTE greens.",
        ],
        debriefQuestions: [
          "Where did UV tracer residue remain after the first wash?",
          "Why are hand antiseptics never a substitute for proper soap-and-water handwashing?",
        ],
      },
      {
        title: "Station 2: Thermometer Calibration & Internal Temp Verification",
        duration: "15 Minutes",
        setup: "Digital probe thermometers, crushed ice + water slurry cup (32 deg F), boiling water cup or hot-hold sim, sanitizer wipes.",
        scenarioPrompt: "Verify thermometer accuracy via ice-point calibration, then probe simulated poultry (165 deg F), ground beef (155 deg F), and cold-held dairy (<=41 deg F).",
        criticalActions: [
          "Submerge stem sensor in ice-water slurry without touching cup sides; verify 32 deg F (+/- 2 deg F) reading.",
          "Clean and sanitize probe with alcohol/sanitizer wipe between every food item.",
          "Insert probe into thickest part of product away from bone, fat, or pan bottom and hold >=15 seconds.",
          "Identify any item in the Temperature Danger Zone (41-135 deg F) and state corrective action.",
        ],
        debriefQuestions: [
          "What happens if you probe a thin burger patty horizontally vs. vertically?",
          "When is a hot-held item safe to reheat vs. when must it be discarded?",
        ],
      },
      {
        title: "Station 3: 3-Compartment Sink & Sanitizer Concentration Drill",
        duration: "15 Minutes",
        setup: "3-bay sink diagram or tubs (Wash / Rinse / Sanitize), detergent, quat & chlorine test strips, soiled utensils.",
        scenarioPrompt: "Set up a manual warewashing station from scratch and verify chemical sanitizer concentration before air-drying.",
        criticalActions: [
          "Scrape and pre-rinse food debris before placing items in Bay 1 (detergent solution >=110 deg F).",
          "Rinse completely in Bay 2 (clean warm water) so soap does not neutralize sanitizer.",
          "Immerse in Bay 3 sanitizer for required contact time (e.g., 30-60 sec) and test with matching test strip (Quat 200-400 ppm or Chlorine 50-100 ppm).",
          "Place wares inverted on clean drainboard to air-dry completely (never towel-dry).",
        ],
        debriefQuestions: [
          "Why does leftover detergent in Bay 3 invalidate sanitizer effectiveness?",
          "How often should sanitizer solution be tested and replaced during a shift?",
        ],
      },
      {
        title: "Station 4: Allergen Emergency & Receiving Inspection",
        duration: "15 Minutes",
        setup: "Mock delivery invoice, damaged/dented cans, temperature log sheet, Big 9 allergen order ticket.",
        scenarioPrompt: "Inspect an incoming cold delivery and prepare an allergen-safe order for a guest with a severe tree nut and shellfish allergy.",
        criticalActions: [
          "Check cold truck/package temps (<=41 deg F), reject swollen/severely dented cans or thawed/refrozen items.",
          "Verify FIFO date-marking labels and proper top-to-bottom cooler storage order (RTE top -> seafood -> whole beef/pork -> ground meats -> poultry bottom).",
          "Wash hands, change apron/gloves, and use dedicated sanitized prep utensils for the allergen order.",
          "Escalate any suspected cross-contact before the plate leaves the pass.",
        ],
        debriefQuestions: [
          "Why can't you simply pick an allergen off a finished plate?",
          "What is the #1 reason deliveries should be rejected at the back door?",
        ],
      },
    ];
  }

  if (category === "Workplace & OSHA") {
    return [
      {
        title: "Station 1: GHS Label Reading & SDS Lookup Drill",
        duration: "15 Minutes",
        setup: "OSHA SDS binder, 4 sample chemical containers (corrosive, flammable, oxidizer, unlabeled secondary bottle), GHS pictogram cards.",
        scenarioPrompt: "An employee finds an unlabeled spray bottle near a chemical spill. Locate the matching SDS and identify PPE, first aid, and spill controls.",
        criticalActions: [
          "Identify the 9 GHS pictograms and explain signal words ('Danger' vs. 'Warning').",
          "Navigate the 16-section SDS format rapidly (Section 2 Hazards, Section 4 First Aid, Section 8 PPE, Section 6 Accidental Release).",
          "Properly label the secondary container with product identifier and hazard warnings.",
          "Select the exact required PPE (chemical splash goggles, nitrile/neoprene gloves) before cleanup.",
        ],
        debriefQuestions: [
          "When is a secondary container exempt from workplace labeling?",
          "Which SDS section tells you what fire extinguisher type to use?",
        ],
      },
      {
        title: "Station 2: Lockout/Tagout (LOTO) 6-Step Sequence",
        duration: "15 Minutes",
        setup: "Mock disconnect switch/valve, personal padlock, group hasp, danger tag, voltage tester/try-out card.",
        scenarioPrompt: "A technician must clear a jam inside a motorized conveyor. Execute the full OSHA 1910.147 energy isolation sequence.",
        criticalActions: [
          "Notify affected employees and shut down equipment using normal stopping controls.",
          "Isolate all energy sources (electrical, pneumatic, hydraulic, gravity/stored energy).",
          "Apply personal lock and signed/dated tag to each isolating device.",
          "Verify zero-energy state ('Try-Out' test at start button / test meter) before reaching into hazard zone.",
        ],
        debriefQuestions: [
          "Why is turning off the machine at the E-stop alone NOT compliant LOTO?",
          "What is the rule regarding one lock, one key, and multiple workers?",
        ],
      },
      {
        title: "Station 3: PPE Inspection, Donning & Fit Check",
        duration: "15 Minutes",
        setup: "Hard hats, ANSI Z87.1 safety glasses, hearing protection, cut-resistant gloves, high-vis vests, N95/respirator samples.",
        scenarioPrompt: "Inspect issued PPE for defects and outfit a worker entering a high-noise, overhead-hazard warehouse bay.",
        criticalActions: [
          "Inspect hard hat shell/suspension for cracks or UV brittleness; check ANSI markings on eyewear.",
          "Demonstrate proper roll-and-pull ear plug insertion for effective NRR attenuation.",
          "Match glove cut/chemical rating to the specific task hazard.",
          "Identify when engineering/administrative controls must precede PPE under the Hierarchy of Controls.",
        ],
        debriefQuestions: [
          "Why is PPE the last line of defense in the Hierarchy of Controls?",
          "What defects require immediate removal of PPE from service?",
        ],
      },
      {
        title: "Station 4: Emergency Action Plan (EAP) & Fire Extinguisher (PASS)",
        duration: "15 Minutes",
        setup: "Training fire extinguisher (or prop), facility evacuation map, spill kit, incident report form.",
        scenarioPrompt: "A small Class B solvent fire starts near an exit corridor. Decide whether to fight or evacuate, and demonstrate PASS.",
        criticalActions: [
          "Verify evacuation route is clear behind you and pull the fire alarm before attempting extinguishment.",
          "Confirm extinguisher class matches fire type (A: combustibles, B: liquids, C: electrical).",
          "Demonstrate PASS: Pull pin, Aim at base of fire, Squeeze lever, Sweep side to side.",
          "Account for all team members at the designated rally point and complete an OSHA/internal near-miss report.",
        ],
        debriefQuestions: [
          "At what point must you abandon fighting a fire and evacuate immediately?",
          "Who is responsible for headcount verification at the assembly area?",
        ],
      },
    ];
  }

  // Default: CPR & Emergency / Healthcare & BLS
  return [
    {
      title: "Station 1: Adult High-Quality CPR & AED Deployment",
      duration: "20 Minutes",
      setup: "Feedback adult CPR manikin, AED training unit with adult pads, stopwatch, barrier mask, alcohol wipes.",
      scenarioPrompt: "You encounter an unresponsive adult colleague collapsed in a hallway. No pulse/normal breathing is detected.",
      criticalActions: [
        "Verify scene safety, tap & shout, scan breathing <=10 seconds (recognize agonal gasps as arrest).",
        "Direct a specific bystander to call 911 and retrieve the AED.",
        "Deliver 30 compressions at 100-120/min, depth 2.0-2.4 in (5-6 cm), with full chest recoil and <10 sec pauses.",
        "Power on AED, bare/dry chest, place pads (upper-right & lower-left), clear all contact, shock if advised, resume CPR immediately.",
      ],
      debriefQuestions: [
        "What was your Chest Compression Fraction (CCF) and how can team switching every 2 minutes prevent fatigue?",
        "Why must compressions resume immediately after a shock without checking a pulse?",
      ],
    },
    {
      title: "Station 2: Pediatric (Child & Infant) CPR & Choking Relief",
      duration: "15 Minutes",
      setup: "Infant CPR/choking manikin, child/junior manikin, pediatric AED pads/attenuator key.",
      scenarioPrompt: "Part A: An infant is choking silently (severe airway obstruction). Part B: The infant becomes unresponsive.",
      criticalActions: [
        "Support infant head/jaw face-down on forearm; deliver 5 firm back slaps between shoulder blades.",
        "Turn infant face-up supporting head; deliver 5 chest thrusts on lower sternum (repeat 5 & 5 until object expelled or unresponsive).",
        "When unresponsive, lower to firm surface, call 911, check mouth for visible object (no blind finger sweeps).",
        "Perform infant CPR (two-finger or two-thumb encircling, ~1.5 in depth) and use pediatric AED pads or anterior-posterior placement.",
      ],
      debriefQuestions: [
        "How does compression depth differ between an infant (~1.5 in), child (~2 in), and adult (2.0-2.4 in)?",
        "When do you use the two-thumb encircling technique vs. two fingers?",
      ],
    },
    {
      title: "Station 3: Airway Management, Rescue Breathing & BVM Seal",
      duration: "15 Minutes",
      setup: "CPR manikin with lung bags, pocket mask with one-way valve, adult & pediatric BVM trainers.",
      scenarioPrompt: "A patient has a pulse/needs rescue breathing or two-rescuer BVM ventilation during resuscitation.",
      criticalActions: [
        "Open airway using head-tilt/chin-lift (or jaw thrust if C-spine injury suspected).",
        "Create airtight E-C clamp seal with pocket mask or BVM without pressing soft neck tissue.",
        "Deliver each breath over 1 second just until visible chest rise (avoid excessive volume/rate).",
        "Coordinate 30:2 (or 15:2 for 2-rescuer pediatric) transitions in <10 seconds.",
      ],
      debriefQuestions: [
        "What complications are caused by over-ventilating too fast or too forcefully?",
        "How do you adjust your seal if you do not see chest rise on the first breath?",
      ],
    },
    {
      title: "Station 4: First Aid, Bleeding Control & Medical Emergencies",
      duration: "15 Minutes",
      setup: "Epinephrine auto-injector trainer, naloxone trainer, gauze/tourniquet trainer, nitrile gloves.",
      scenarioPrompt: "Respond to severe arterial extremity bleeding, suspected anaphylaxis, or opioid overdose while maintaining BSI/PPE.",
      criticalActions: [
        "Don nitrile gloves before contact; apply firm direct pressure with sterile gauze to bleeding wound.",
        "If life-threatening limb bleeding persists, apply tourniquet 2-3 inches above wound (never over a joint) and note time.",
        "For anaphylaxis, administer Epinephrine auto-injector into outer mid-thigh (hold 3-10 sec per device) and call 911.",
        "For suspected opioid overdose with respiratory depression, administer naloxone and support airway/breathing.",
      ],
      debriefQuestions: [
        "Why is it critical to record the exact time a tourniquet is applied?",
        "Why must a person receiving epinephrine still be transported to the emergency department?",
      ],
    },
  ];
}

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  const course = getCourse(params.slug);
  if (!course) {
    return Response.json({ error: "Course not found." }, { status: 404 });
  }

  const pdf = await PDFDocument.create();
  const fontBold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await pdf.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdf.embedFont(StandardFonts.Courier);

  const pages: PDFPage[] = [];
  const newPage = (): PDFPage => {
    const p = pdf.addPage([PAGE_W, PAGE_H]);
    p.drawRectangle({ x: 0, y: 0, width: PAGE_W, height: PAGE_H, color: WHITE });
    pages.push(p);
    return p;
  };

  const drawWrapped = (
    page: PDFPage,
    text: string,
    x: number,
    y: number,
    maxW: number,
    size: number,
    font: PDFFont = fontReg,
    color: RGB = INK,
    lineHeight = size * 1.38
  ): number => {
    const lines = wrapText(text, font, size, maxW);
    let cy = y;
    for (const line of lines) {
      page.drawText(line, { x, y: cy, size, font, color });
      cy -= lineHeight;
    }
    return cy;
  };

  const drawSectionBadge = (page: PDFPage, label: string, y: number, color: RGB = BLUE): number => {
    const clean = sanitizeWinAnsi(label).toUpperCase();
    const w = fontBold.widthOfTextAtSize(clean, 8.5) + 16;
    page.drawRectangle({ x: MARGIN_X, y: y - 4, width: w, height: 17, color });
    page.drawText(clean, { x: MARGIN_X + 8, y: y + 1, size: 8.5, font: fontBold, color: WHITE });
    return y - 22;
  };

  const drawSectionTitle = (page: PDFPage, title: string, y: number, size = 16): number => {
    const cy = drawWrapped(page, title, MARGIN_X, y, CONTENT_W, size, fontBold, NAVY, size * 1.25);
    page.drawLine({
      start: { x: MARGIN_X, y: cy + 4 },
      end: { x: PAGE_W - MARGIN_X, y: cy + 4 },
      thickness: 1,
      color: BORDER,
    });
    return cy - 10;
  };

  const drawCallout = (
    page: PDFPage,
    title: string,
    bodyLines: string[],
    y: number,
    bgColor: RGB = BG_BLUE,
    accentColor: RGB = BLUE
  ): number => {
    const padX = 12;
    const padY = 10;
    const innerW = CONTENT_W - padX * 2 - 4;
    let totalH = padY * 2 + 14;
    const wrappedBody: string[][] = bodyLines.map((l) => wrapText(l, fontReg, 9.5, innerW));
    for (const grp of wrappedBody) {
      totalH += grp.length * 13 + 3;
    }
    const boxBottom = y - totalH;
    page.drawRectangle({ x: MARGIN_X, y: boxBottom, width: CONTENT_W, height: totalH, color: bgColor });
    page.drawRectangle({ x: MARGIN_X, y: boxBottom, width: 4, height: totalH, color: accentColor });
    page.drawText(sanitizeWinAnsi(title), {
      x: MARGIN_X + padX + 4,
      y: y - padY - 9,
      size: 10,
      font: fontBold,
      color: accentColor,
    });
    let cy = y - padY - 24;
    for (const grp of wrappedBody) {
      for (const line of grp) {
        page.drawText(line, { x: MARGIN_X + padX + 4, y: cy, size: 9.5, font: fontReg, color: INK });
        cy -= 13;
      }
      cy -= 3;
    }
    return boxBottom - 10;
  };

  // =========================================================================
  // PAGE 1: COVER PAGE & TABLE OF CONTENTS
  // =========================================================================
  const p1 = newPage();
  p1.drawRectangle({ x: 0, y: PAGE_H - 210, width: PAGE_W, height: 210, color: NAVY });
  p1.drawRectangle({ x: 0, y: PAGE_H - 218, width: PAGE_W, height: 8, color: BLUE });

  p1.drawText("ONBOARDOPS CERTIFY  |  INSTRUCTOR & EMPLOYER EDITION", {
    x: MARGIN_X,
    y: PAGE_H - 54,
    size: 10,
    font: fontBold,
    color: rgb(191 / 255, 219 / 255, 254 / 255),
  });
  let coverY = drawWrapped(
    p1,
    course.title,
    MARGIN_X,
    PAGE_H - 96,
    CONTENT_W,
    24,
    fontBold,
    WHITE,
    30
  );
  drawWrapped(
    p1,
    "Complete Instructor Lecture Manual, Hands-On Practical Lab Guide, Skill Checkoff Rubrics, Quiz Answer Key & Compliance Recordkeeping Forms",
    MARGIN_X,
    coverY - 6,
    CONTENT_W,
    11,
    fontReg,
    rgb(226 / 255, 232 / 255, 240 / 255),
    15
  );

  // Course Metadata Box
  let y1 = PAGE_H - 250;
  p1.drawRectangle({
    x: MARGIN_X,
    y: y1 - 108,
    width: CONTENT_W,
    height: 108,
    color: BG_LIGHT,
    borderColor: BORDER,
    borderWidth: 1,
  });
  const metaRows: [string, string][] = [
    ["Course Category:", course.category],
    ["Standard Reference:", course.standardRef],
    ["Estimated Duration:", `${course.durationMins} min cognitive + 60-90 min hands-on practical lab`],
    ["Passing Score & Validity:", `${course.passPct}% written exam + 100% critical skills | Valid ${course.validYears} yr(s)`],
    ["Document Version:", "2026 Instructor Edition (OnboardOps Certify)"],
  ];
  let my = y1 - 22;
  for (const [k, v] of metaRows) {
    p1.drawText(sanitizeWinAnsi(k), { x: MARGIN_X + 14, y: my, size: 9.5, font: fontBold, color: NAVY });
    p1.drawText(sanitizeWinAnsi(v).slice(0, 74), { x: MARGIN_X + 152, y: my, size: 9.5, font: fontReg, color: INK });
    my -= 18;
  }

  // Table of Contents (placeholders will match exact deterministic 30-page layout)
  const moduleStart = 4;
  const modulePages = course.lessons.length * 2;
  const labStart = moduleStart + modulePages;
  const rubricStart = labStart + 5;
  const keyStart = rubricStart + 3;
  const formStart = keyStart + 3;
  const rosterPage = formStart + 3;

  y1 -= 136;
  p1.drawText("TABLE OF CONTENTS", { x: MARGIN_X, y: y1, size: 12, font: fontBold, color: NAVY });
  p1.drawLine({ start: { x: MARGIN_X, y: y1 - 5 }, end: { x: PAGE_W - MARGIN_X, y: y1 - 5 }, thickness: 1, color: NAVY });
  y1 -= 24;

  const tocEntries: [string, string][] = [
    ["1. Course Overview, Instructor Qualifications & Class Agenda", "Page 2"],
    ["2. Recommended Training Equipment & Pre-Class Inspection", "Page 3"],
    [`3. Module-by-Module Lecture Scripts & Demo Guides (${course.lessons.length} Modules)`, `Pages ${moduleStart}-${labStart - 1}`],
    ["4. Hands-On Practical Lab Drills & Scenario Scripts (4 Stations)", `Pages ${labStart}-${rubricStart - 1}`],
    ["5. Printable Skill Checkoff & Pass/Fail Grading Rubrics", `Pages ${rubricStart}-${keyStart - 1}`],
    [`6. Live Quiz Answer Key & Instructor Rationale (${course.questions.length} Items)`, `Pages ${keyStart}-${formStart - 1}`],
    ["7. Employer Compliance, Sanitization & Remediation Logs", `Pages ${formStart}-${rosterPage - 1}`],
    ["8. Printable Class Attendance Roster & Instructor Sign-Off Sheet", `Page ${rosterPage}`],
  ];

  for (const [label, pg] of tocEntries) {
    p1.drawText(sanitizeWinAnsi(label), { x: MARGIN_X + 4, y: y1, size: 10.5, font: fontReg, color: INK });
    p1.drawText(pg, { x: PAGE_W - MARGIN_X - 75, y: y1, size: 10.5, font: fontBold, color: BLUE });
    p1.drawLine({
      start: { x: MARGIN_X + 4, y: y1 - 6 },
      end: { x: PAGE_W - MARGIN_X, y: y1 - 6 },
      thickness: 0.4,
      color: BORDER,
    });
    y1 -= 26;
  }

  drawCallout(
    p1,
    "HOW TO USE THIS MANUAL",
    [
      "Instructors and workplace safety coordinators can run this course as a blended program (students complete the online OnboardOps Certify cognitive modules + exam, then complete the live hands-on lab stations) or as a full instructor-led classroom session using the lecture scripts in Section 3.",
    ],
    y1 - 8,
    BG_BLUE,
    BLUE
  );

  // =========================================================================
  // PAGE 2: COURSE OVERVIEW, INSTRUCTOR QUALIFICATIONS & AGENDA
  // =========================================================================
  const p2 = newPage();
  let y2 = TOP_Y;
  y2 = drawSectionBadge(p2, "Section 1  |  Program Administration", y2);
  y2 = drawSectionTitle(p2, "Course Overview, Instructor Qualifications & Room Setup", y2);

  y2 = drawWrapped(
    p2,
    `This manual governs live, blended, and workplace-verified delivery of "${course.title}" in alignment with ${course.standardRef}. All instructors must verify candidate identity, enforce universal safety/sanitization precautions, and document 100% completion of critical practical skills before issuing a Hands-On Verified credential.`,
    MARGIN_X,
    y2,
    CONTENT_W,
    10,
    fontReg,
    INK
  );
  y2 -= 14;

  y2 = drawCallout(
    p2,
    "INSTRUCTOR QUALIFICATIONS & AUTHORIZATION",
    [
      "- Hold a current, valid provider or instructor credential in the subject area (or designated employer safety officer / clinical educator status).",
      "- Complete full review of all module scripts, practical lab stations, and quiz rationales prior to class.",
      "- Maintain active liability/workplace authorization and retain signed attendance rosters for at least 3 years (or per OSHA/state mandate).",
    ],
    y2,
    BG_LIGHT,
    NAVY
  );

  p2.drawText("ROOM SETUP & STUDENT-TO-EQUIPMENT RATIO", { x: MARGIN_X, y: y2 - 4, size: 11, font: fontBold, color: NAVY });
  y2 -= 20;
  const setupBullets = [
    "Recommended Instructor-to-Student Ratio: 1:6 to 1:10 max for hands-on skills evaluation.",
    "Equipment Ratio: Minimum 1 training unit/manikin/kit per 2-3 students so active practice exceeds 60% of lab time.",
    "Floor Space: Clear, dry, well-lit room with >=35 sq ft per participant and unobstructed emergency egress.",
    "Sanitization Station: 70% isopropyl alcohol wipes, nitrile gloves, and biohazard/trash receptacle at every station.",
  ];
  for (const b of setupBullets) {
    y2 = drawWrapped(p2, `* ${b}`, MARGIN_X + 6, y2, CONTENT_W - 12, 9.5, fontReg, INK) - 4;
  }

  y2 -= 10;
  p2.drawText("RECOMMENDED CLASS SCHEDULE / AGENDA (BLENDED OR FULL CLASSROOM)", {
    x: MARGIN_X,
    y: y2,
    size: 11,
    font: fontBold,
    color: NAVY,
  });
  y2 -= 14;

  const agendaRows: [string, string, string][] = [
    ["0:00 - 0:10", "Welcome, Roster Check & Safety Briefing", "Instructor"],
    ["0:10 - 0:45", `Core Cognitive Modules 1-${Math.ceil(course.lessons.length / 2)} (Lecture + Demos)`, "Instructor + Class"],
    ["0:45 - 0:55", "Short Break & Station Reset", "All"],
    ["0:55 - 1:25", `Core Cognitive Modules ${Math.ceil(course.lessons.length / 2) + 1}-${course.lessons.length} + Knowledge Checks`, "Instructor + Class"],
    ["1:25 - 2:25", "Hands-On Practical Lab Stations 1-4 (Rotating Drills)", "Small Groups (2-3)"],
    ["2:25 - 2:45", "Practical Skill Checkoffs & Remediation", "1-on-1 Evaluation"],
    ["2:45 - 3:05", `Written Exam (${course.passPct}% Pass) & Roster Sign-Off`, "Individual / Final"],
  ];

  // Table header
  p2.drawRectangle({ x: MARGIN_X, y: y2 - 18, width: CONTENT_W, height: 18, color: NAVY });
  p2.drawText("TIME", { x: MARGIN_X + 8, y: y2 - 13, size: 8.5, font: fontBold, color: WHITE });
  p2.drawText("ACTIVITY", { x: MARGIN_X + 95, y: y2 - 13, size: 8.5, font: fontBold, color: WHITE });
  p2.drawText("FORMAT", { x: MARGIN_X + 410, y: y2 - 13, size: 8.5, font: fontBold, color: WHITE });
  y2 -= 18;

  agendaRows.forEach(([time, act, fmt], idx) => {
    const rowH = 20;
    p2.drawRectangle({
      x: MARGIN_X,
      y: y2 - rowH,
      width: CONTENT_W,
      height: rowH,
      color: idx % 2 === 0 ? WHITE : BG_LIGHT,
      borderColor: BORDER,
      borderWidth: 0.5,
    });
    p2.drawText(time, { x: MARGIN_X + 8, y: y2 - 13, size: 8.5, font: fontMono, color: INK });
    p2.drawText(sanitizeWinAnsi(act), { x: MARGIN_X + 95, y: y2 - 13, size: 8.5, font: fontReg, color: INK });
    p2.drawText(sanitizeWinAnsi(fmt), { x: MARGIN_X + 410, y: y2 - 13, size: 8.5, font: fontReg, color: SOFT });
    y2 -= rowH;
  });

  // =========================================================================
  // PAGE 3: TRAINING EQUIPMENT, INSPECTION CHECKLIST & SUPPLIER LINKS
  // =========================================================================
  const p3 = newPage();
  let y3 = TOP_Y;
  y3 = drawSectionBadge(p3, "Section 2  |  Equipment & Logistics", y3);
  y3 = drawSectionTitle(p3, "Recommended Training Equipment & Pre-Class Inspection", y3);

  y3 = drawWrapped(
    p3,
    `The equipment list below is tailored to "${course.category}" courses. Direct supplier URLs are provided for rapid procurement. Inspect all training gear at least 24 hours before class.`,
    MARGIN_X,
    y3,
    CONTENT_W,
    9.5,
    fontReg,
    SOFT
  );
  y3 -= 10;

  const equipment = getRecommendedEquipment(course.category);
  for (const item of equipment) {
    const cardH = 66;
    if (y3 - cardH < BOTTOM_Y + 95) break;
    p3.drawRectangle({
      x: MARGIN_X,
      y: y3 - cardH,
      width: CONTENT_W,
      height: cardH,
      color: WHITE,
      borderColor: BORDER,
      borderWidth: 0.8,
    });
    p3.drawRectangle({ x: MARGIN_X, y: y3 - cardH, width: 3.5, height: cardH, color: BLUE });
    p3.drawText(sanitizeWinAnsi(item.name), { x: MARGIN_X + 10, y: y3 - 14, size: 10, font: fontBold, color: NAVY });
    p3.drawText(sanitizeWinAnsi(`Est. ${item.estPrice}`), {
      x: PAGE_W - MARGIN_X - 95,
      y: y3 - 14,
      size: 9,
      font: fontBold,
      color: GREEN,
    });
    drawWrapped(p3, item.purpose, MARGIN_X + 10, y3 - 28, CONTENT_W - 20, 8.5, fontReg, INK, 11);
    p3.drawText(sanitizeWinAnsi(`Supplier: ${item.url}`), {
      x: MARGIN_X + 10,
      y: y3 - 56,
      size: 8,
      font: fontMono,
      color: BLUE,
    });
    y3 -= cardH + 7;
  }

  y3 -= 4;
  drawCallout(
    p3,
    "PRE-CLASS EQUIPMENT INSPECTION CHECKLIST",
    [
      "[ ] Batteries tested in all AED trainers, timers, and digital thermometers (spares packed).",
      "[ ] Manikin lung bags / valves replaced; surfaces wiped with 70% alcohol or EPA disinfectant.",
      "[ ] Printed copies of Skill Checkoffs (Pages 21-23) and Attendance Roster (Page 30) staged.",
    ],
    y3,
    BG_AMBER,
    AMBER
  );

  // =========================================================================
  // PAGES 4-15: MODULE-BY-MODULE LECTURE SCRIPTS & DEMO GUIDES (2 PAGES EACH)
  // =========================================================================
  course.lessons.forEach((lesson, idx) => {
    const modNum = idx + 1;

    // Page A: Lecture Script & Key Talking Points
    const pA = newPage();
    let yA = TOP_Y;
    yA = drawSectionBadge(pA, `Section 3  |  Module ${modNum} of ${course.lessons.length} (Part 1: Lecture)`, yA);
    yA = drawSectionTitle(pA, `Module ${modNum}: ${lesson.title}`, yA, 15);

    yA = drawCallout(pA, "INSTRUCTOR OBJECTIVE & OPENING SCRIPT", [lesson.summary], yA, BG_BLUE, BLUE);

    pA.drawText("KEY TALKING POINTS (COVER EVERY POINT ALOUD)", {
      x: MARGIN_X,
      y: yA - 4,
      size: 10.5,
      font: fontBold,
      color: NAVY,
    });
    yA -= 20;

    lesson.points.forEach((pt, ptIdx) => {
      if (yA < BOTTOM_Y + 30) return;
      const boxLines = wrapText(`${ptIdx + 1}. ${pt}`, fontReg, 9.5, CONTENT_W - 18);
      const blockH = boxLines.length * 13 + 8;
      pA.drawRectangle({
        x: MARGIN_X,
        y: yA - blockH + 10,
        width: CONTENT_W,
        height: blockH,
        color: ptIdx % 2 === 0 ? BG_LIGHT : WHITE,
        borderColor: BORDER,
        borderWidth: 0.4,
      });
      let ly = yA - 2;
      for (const line of boxLines) {
        pA.drawText(line, { x: MARGIN_X + 9, y: ly, size: 9.5, font: fontReg, color: INK });
        ly -= 13;
      }
      yA -= blockH + 5;
    });

    // Page B: Live Demonstration Cues, Common Mistakes & Knowledge Check
    const pB = newPage();
    let yB = TOP_Y;
    yB = drawSectionBadge(pB, `Section 3  |  Module ${modNum} of ${course.lessons.length} (Part 2: Demo & Debrief)`, yB);
    yB = drawSectionTitle(pB, `Module ${modNum} Facilitation Guide: ${lesson.title}`, yB, 14);

    yB = drawCallout(
      pB,
      "LIVE DEMONSTRATION CUES (SHOW, THEN DO)",
      [
        `1. Silent/Full-Speed Demo: Demonstrate the core workflow from Module ${modNum} at real-time emergency or operational speed without interruption.`,
        "2. Step-by-Step Narration: Repeat slowly, calling out exact anatomical/procedural landmarks, safety thresholds, and critical sequence order.",
        "3. Guided Group Practice: Have pairs practice while you circulate and give immediate positive + corrective coaching.",
      ],
      yB,
      BG_BLUE,
      BLUE
    );

    yB = drawCallout(
      pB,
      "COMMON STUDENT MISTAKES TO WATCH FOR",
      [
        "* Rushing the initial scene/hazard check or skipping PPE/hand hygiene before touching equipment or victims.",
        "* Incomplete execution of critical numeric thresholds (e.g., compression depth/recoil, temperature danger zone, contact times, or sequence steps).",
        "* Hesitation during team handoffs or failing to verbalize clear commands to bystanders/coworkers.",
      ],
      yB,
      BG_AMBER,
      AMBER
    );

    if (lesson.knowledgeCheck) {
      const kc = lesson.knowledgeCheck;
      pB.drawText("KNOWLEDGE CHECK DISCUSSION GUIDE", { x: MARGIN_X, y: yB - 4, size: 11, font: fontBold, color: NAVY });
      yB -= 20;
      yB = drawWrapped(pB, `Prompt: ${kc.prompt}`, MARGIN_X, yB, CONTENT_W, 10, fontBold, INK) - 8;

      kc.options.forEach((opt, oIdx) => {
        const letter = String.fromCharCode(65 + oIdx);
        const isCorrect = oIdx === kc.correctIndex;
        const prefix = isCorrect ? `[CORRECT] ${letter}. ` : `          ${letter}. `;
        yB = drawWrapped(
          pB,
          `${prefix}${opt}`,
          MARGIN_X + 8,
          yB,
          CONTENT_W - 16,
          9.5,
          isCorrect ? fontBold : fontReg,
          isCorrect ? GREEN : INK
        ) - 4;
      });
      yB -= 6;
      drawCallout(pB, "INSTRUCTOR RATIONALE", [kc.explanation], yB, BG_GREEN, GREEN);
    } else {
      drawCallout(
        pB,
        "GROUP CHECK-IN QUESTION",
        [
          `Ask the class: "What is the single highest-risk error in ${lesson.title}, and what corrective action prevents it?"`,
          "Confirm all students can state the standard threshold from memory before advancing to the next module.",
        ],
        yB,
        BG_GREEN,
        GREEN
      );
    }
  });

  // =========================================================================
  // PAGES 16-20: HANDS-ON PRACTICAL LAB DRILLS & SCENARIO SCRIPTS (5 PAGES)
  // =========================================================================
  const stations = getLabStations(course.category);
  stations.forEach((st, idx) => {
    const pLab = newPage();
    let yL = TOP_Y;
    yL = drawSectionBadge(pLab, `Section 4  |  Practical Lab Station ${idx + 1} of 4`, yL);
    yL = drawSectionTitle(pLab, st.title, yL, 15);

    yL = drawCallout(
      pLab,
      `STATION LOGISTICS (${st.duration})`,
      [`Required Setup: ${st.setup}`],
      yL,
      BG_LIGHT,
      NAVY
    );

    yL = drawCallout(
      pLab,
      "SCENARIO PROMPT (READ ALOUD TO CANDIDATES)",
      [st.scenarioPrompt],
      yL,
      BG_BLUE,
      BLUE
    );

    pLab.drawText("CRITICAL ACTIONS CHECKLIST (MUST PERFORM 100% WITHOUT PROMPTING)", {
      x: MARGIN_X,
      y: yL - 4,
      size: 10.5,
      font: fontBold,
      color: NAVY,
    });
    yL -= 20;

    st.criticalActions.forEach((act) => {
      yL = drawWrapped(pLab, `[ ]  ${act}`, MARGIN_X + 6, yL, CONTENT_W - 12, 9.5, fontReg, INK) - 6;
    });

    yL -= 10;
    drawCallout(pLab, "POST-DRILL DEBRIEF QUESTIONS", st.debriefQuestions.map((q, qi) => `${qi + 1}. ${q}`), yL, BG_GREEN, GREEN);
  });

  // Page 20: Integrated Capstone Simulation & Group Debrief
  const pCap = newPage();
  let yC = TOP_Y;
  yC = drawSectionBadge(pCap, "Section 4  |  Capstone Integration", yC);
  yC = drawSectionTitle(pCap, "Full-Class Integrated Capstone Simulation & Debrief", yC, 15);

  yC = drawWrapped(
    pCap,
    "After completing Stations 1-4, run a timed 10-minute capstone simulation combining scene assessment, primary intervention, communication/handoff, and documentation under realistic time pressure.",
    MARGIN_X,
    yC,
    CONTENT_W,
    10,
    fontReg,
    INK
  );
  yC -= 14;

  yC = drawCallout(
    pCap,
    "CAPSTONE EXECUTION PROTOCOL",
    [
      "1. Assign Roles: Team Lead, Primary Responder/Operator, Equipment/Logistics Support, and Observer.",
      "2. Inject a Complication at Minute 3: (e.g., bystander interference, equipment swap, or sudden patient/process deterioration).",
      "3. Require Closed-Loop Communication: Every delegated task must be acknowledged aloud and confirmed complete.",
      "4. Rotate Roles so every candidate serves as Team Lead or Primary Responder at least once.",
    ],
    yC,
    BG_BLUE,
    BLUE
  );

  drawCallout(
    pCap,
    "PLUS / DELTA GROUP DEBRIEF FRAMEWORK",
    [
      "+ PLUS (What went well): Highlight timely recognition, safe mechanics, and clear team communication.",
      "DELTA (What to improve): Identify any >10s delays, missed safety checks, or unclear handoffs and re-run once if needed.",
    ],
    yC - 6,
    BG_GREEN,
    GREEN
  );

  // =========================================================================
  // PAGES 21-23: PRINTABLE SKILL CHECKOFF & PASS/FAIL GRADING RUBRICS (3 PAGES)
  // =========================================================================
  const rubricSheets = [
    {
      title: "Candidate Practical Evaluation Sheet A: Core Assessment & Safety",
      focus: "Scene Safety, PPE/Hygiene, Recognition, Activation & Initial Controls",
      items: [
        "Verifies scene/workplace hazards before approaching or handling materials",
        "Applies required PPE / universal precautions / hand hygiene correctly",
        "Completes initial assessment within standard time window (e.g., <=10 sec)",
        "Activates emergency response / escalation with clear, specific role assignment",
        "Maintains closed-loop communication throughout the scenario",
        "Documents or verbalizes critical findings accurately",
      ],
    },
    {
      title: "Candidate Practical Evaluation Sheet B: Technical Execution & Equipment",
      focus: "Primary Technique, Equipment Operation, Thresholds & Precision",
      items: [
        "Positions victim/equipment properly on firm, safe, compliant work surface",
        "Demonstrates correct hand/probe/device placement on first attempt",
        "Maintains target numeric parameters (depth/rate, temp, ppm, or LOTO sequence)",
        "Allows full recovery/recoil/contact time without premature interruption",
        "Operates primary equipment safely (AED, BVM, thermometer, or SDS/LOTO gear)",
        "Adapts correctly when instructor introduces a special situation or complication",
      ],
    },
    {
      title: "Candidate Practical Evaluation Sheet C: Remediation & Final Sign-Off",
      focus: "Integrated Capstone, Error Recovery & Final Credential Determination",
      items: [
        "Completes full integrated scenario from start to handoff without critical error",
        "Self-corrects minor technique drift when prompted or via device feedback",
        "Performs proper post-incident sanitization, sharps/biohazard, or reset procedure",
        "Scores >= passing threshold on written cognitive examination",
        "Meets 100% of critical skill criteria for Hands-On Verified designation",
      ],
    },
  ];

  rubricSheets.forEach((sheet, sIdx) => {
    const pR = newPage();
    let yR = TOP_Y;
    yR = drawSectionBadge(pR, `Section 5  |  Skill Checkoff Rubric ${sIdx + 1} of 3`, yR);
    yR = drawSectionTitle(pR, sheet.title, yR, 14);

    // Candidate info header box
    pR.drawRectangle({
      x: MARGIN_X,
      y: yR - 54,
      width: CONTENT_W,
      height: 54,
      color: BG_LIGHT,
      borderColor: BORDER,
      borderWidth: 0.8,
    });
    pR.drawText("Candidate Name: _____________________________________", { x: MARGIN_X + 10, y: yR - 18, size: 9.5, font: fontBold, color: INK });
    pR.drawText("Date: _______________", { x: MARGIN_X + 375, y: yR - 18, size: 9.5, font: fontBold, color: INK });
    pR.drawText("Evaluator Name: ______________________________________", { x: MARGIN_X + 10, y: yR - 40, size: 9.5, font: fontReg, color: INK });
    pR.drawText(`Focus: ${sheet.focus.slice(0, 32)}`, { x: MARGIN_X + 335, y: yR - 40, size: 8.5, font: fontReg, color: SOFT });
    yR -= 70;

    // Rubric table header
    pR.drawRectangle({ x: MARGIN_X, y: yR - 20, width: CONTENT_W, height: 20, color: NAVY });
    pR.drawText("CRITICAL SKILL CRITERION", { x: MARGIN_X + 10, y: yR - 14, size: 8.5, font: fontBold, color: WHITE });
    pR.drawText("PASS", { x: MARGIN_X + 370, y: yR - 14, size: 8.5, font: fontBold, color: WHITE });
    pR.drawText("REMEDIATE", { x: MARGIN_X + 435, y: yR - 14, size: 8.5, font: fontBold, color: WHITE });
    yR -= 20;

    sheet.items.forEach((crit, cIdx) => {
      const rowH = 38;
      pR.drawRectangle({
        x: MARGIN_X,
        y: yR - rowH,
        width: CONTENT_W,
        height: rowH,
        color: cIdx % 2 === 0 ? WHITE : BG_LIGHT,
        borderColor: BORDER,
        borderWidth: 0.6,
      });
      drawWrapped(pR, `${cIdx + 1}. ${crit}`, MARGIN_X + 10, yR - 14, 340, 9, fontReg, INK, 12);
      pR.drawText("[  ]", { x: MARGIN_X + 376, y: yR - 20, size: 10, font: fontMono, color: INK });
      pR.drawText("[  ]", { x: MARGIN_X + 455, y: yR - 20, size: 10, font: fontMono, color: INK });
      yR -= rowH;
    });

    yR -= 16;
    pR.drawRectangle({
      x: MARGIN_X,
      y: yR - 72,
      width: CONTENT_W,
      height: 72,
      color: WHITE,
      borderColor: BORDER,
      borderWidth: 0.8,
    });
    pR.drawText("FINAL DETERMINATION:   [  ] PASS (Hands-On Verified)     [  ] NEEDS REMEDIATION", {
      x: MARGIN_X + 12,
      y: yR - 20,
      size: 9.5,
      font: fontBold,
      color: NAVY,
    });
    pR.drawText("Evaluator Notes: __________________________________________________________________", {
      x: MARGIN_X + 12,
      y: yR - 42,
      size: 9,
      font: fontReg,
      color: SOFT,
    });
    pR.drawText("Evaluator Signature: _____________________________________   Time: _______________", {
      x: MARGIN_X + 12,
      y: yR - 60,
      size: 9,
      font: fontReg,
      color: SOFT,
    });
  });

  // =========================================================================
  // PAGES 24-26: LIVE QUIZ ANSWER KEY & INSTRUCTOR RATIONALE (3 PAGES)
  // =========================================================================
  const totalQs = course.questions.length;
  const perKeyPage = Math.max(1, Math.ceil(totalQs / 3));

  for (let kp = 0; kp < 3; kp++) {
    const pK = newPage();
    let yK = TOP_Y;
    yK = drawSectionBadge(pK, `Section 6  |  Exam Answer Key (Page ${kp + 1} of 3)`, yK);
    yK = drawSectionTitle(pK, "Live Quiz Answer Key & Instructor Rationale", yK, 15);

    const slice = course.questions.slice(kp * perKeyPage, (kp + 1) * perKeyPage);
    if (slice.length === 0) {
      drawWrapped(pK, "All exam items for this course are covered on the preceding answer key pages.", MARGIN_X, yK, CONTENT_W, 10, fontReg, SOFT);
    } else {
      slice.forEach((q, qIdx) => {
        if (yK < BOTTOM_Y + 60) return;
        const globalIdx = kp * perKeyPage + qIdx + 1;
        const correctLetter = String.fromCharCode(65 + q.correctIndex);
        const correctText = q.options[q.correctIndex] ?? "";

        yK = drawWrapped(pK, `Q${globalIdx}. ${q.prompt}`, MARGIN_X, yK, CONTENT_W, 9.5, fontBold, NAVY, 12) - 2;
        yK = drawWrapped(
          pK,
          `Answer (${correctLetter}): ${correctText}`,
          MARGIN_X + 10,
          yK,
          CONTENT_W - 10,
          9,
          fontBold,
          GREEN,
          11.5
        ) - 2;
        yK = drawWrapped(
          pK,
          `Rationale: ${q.explanation}`,
          MARGIN_X + 10,
          yK,
          CONTENT_W - 10,
          8.5,
          fontReg,
          SOFT,
          11
        ) - 10;
      });
    }
  }

  // =========================================================================
  // PAGES 27-29: EMPLOYER COMPLIANCE & RECORDKEEPING FORMS (3 PAGES)
  // =========================================================================
  const complianceForms = [
    {
      badge: "Section 7  |  Compliance Form 1 of 3",
      title: "OSHA / AHA / FDA / HIPAA Employer Training Compliance Log",
      subtitle: "Retain completed log in employee safety/HR file for minimum 3 years (or per applicable state/federal mandate).",
      cols: ["Date", "Employee Name", "Department / Role", "Standard / Course", "Trainer Initials", "Renewal Due"],
      widths: [65, 115, 95, 115, 65, 65],
      rows: 14,
    },
    {
      badge: "Section 7  |  Compliance Form 2 of 3",
      title: "Training Equipment Sanitization, Calibration & Maintenance Log",
      subtitle: "Complete before and after every training session to document manikin disinfection, AED battery checks, and thermometer calibration.",
      cols: ["Date", "Equipment ID / Item", "Sanitized / Calibrated?", "Defect / Battery Check", "Staff Initials", "Pass / Out"],
      widths: [65, 130, 95, 115, 60, 55],
      rows: 14,
    },
    {
      badge: "Section 7  |  Compliance Form 3 of 3",
      title: "Candidate Remediation & Retraining Documentation Log",
      subtitle: "Document any candidate requiring additional coaching on written exam (<pass%) or practical skills before final credential sign-off.",
      cols: ["Date", "Candidate Name", "Skill / Topic Missed", "Corrective Coaching Given", "Retest Result", "Instructor Sign"],
      widths: [60, 105, 105, 125, 65, 60],
      rows: 14,
    },
  ];

  complianceForms.forEach((form) => {
    const pF = newPage();
    let yF = TOP_Y;
    yF = drawSectionBadge(pF, form.badge, yF);
    yF = drawSectionTitle(pF, form.title, yF, 14);
    yF = drawWrapped(pF, form.subtitle, MARGIN_X, yF, CONTENT_W, 9, fontReg, SOFT) - 12;

    pF.drawText(`Course: ${course.title}   |   Facility / Employer: ________________________________________`, {
      x: MARGIN_X,
      y: yF,
      size: 9,
      font: fontBold,
      color: INK,
    });
    yF -= 16;

    // Header row
    pF.drawRectangle({ x: MARGIN_X, y: yF - 22, width: CONTENT_W, height: 22, color: NAVY });
    let cx = MARGIN_X;
    form.cols.forEach((col, ci) => {
      pF.drawText(sanitizeWinAnsi(col), { x: cx + 5, y: yF - 14, size: 7.5, font: fontBold, color: WHITE });
      cx += form.widths[ci];
    });
    yF -= 22;

    for (let r = 0; r < form.rows; r++) {
      const rh = 34;
      pF.drawRectangle({
        x: MARGIN_X,
        y: yF - rh,
        width: CONTENT_W,
        height: rh,
        color: r % 2 === 0 ? WHITE : BG_LIGHT,
        borderColor: BORDER,
        borderWidth: 0.5,
      });
      let vx = MARGIN_X;
      for (let ci = 0; ci < form.widths.length - 1; ci++) {
        vx += form.widths[ci];
        pF.drawLine({ start: { x: vx, y: yF }, end: { x: vx, y: yF - rh }, thickness: 0.5, color: BORDER });
      }
      yF -= rh;
    }
  });

  // =========================================================================
  // PAGE 30: PRINTABLE CLASS ATTENDANCE ROSTER & INSTRUCTOR SIGN-OFF (18 ROWS)
  // =========================================================================
  const pRost = newPage();
  let yRo = TOP_Y;
  yRo = drawSectionBadge(pRost, "Section 8  |  Official Class Roster", yRo);
  yRo = drawSectionTitle(pRost, "Printable Class Attendance Roster & Instructor Sign-Off Sheet", yRo, 14);

  pRost.drawText(
    "Instructor: __________________________________   Location: ________________________   Date: ____________",
    { x: MARGIN_X, y: yRo, size: 8.5, font: fontBold, color: INK }
  );
  yRo -= 16;

  const rCols = ["#", "Printed Name", "Email Address", "Written %", "Skills P/F", "Signature", "Cert ID"];
  const rWidths = [22, 112, 130, 50, 50, 86, 70];
  pRost.drawRectangle({ x: MARGIN_X, y: yRo - 20, width: CONTENT_W, height: 20, color: NAVY });
  let rcx = MARGIN_X;
  rCols.forEach((c, ci) => {
    pRost.drawText(c, { x: rcx + 4, y: yRo - 13, size: 7.5, font: fontBold, color: WHITE });
    rcx += rWidths[ci];
  });
  yRo -= 20;

  for (let i = 1; i <= 18; i++) {
    const rh = 28;
    pRost.drawRectangle({
      x: MARGIN_X,
      y: yRo - rh,
      width: CONTENT_W,
      height: rh,
      color: i % 2 === 1 ? WHITE : BG_LIGHT,
      borderColor: BORDER,
      borderWidth: 0.5,
    });
    pRost.drawText(`${i}`, { x: MARGIN_X + 6, y: yRo - 17, size: 8, font: fontMono, color: SOFT });
    let vx = MARGIN_X;
    for (let ci = 0; ci < rWidths.length - 1; ci++) {
      vx += rWidths[ci];
      pRost.drawLine({ start: { x: vx, y: yRo }, end: { x: vx, y: yRo - rh }, thickness: 0.5, color: BORDER });
    }
    yRo -= rh;
  }

  yRo -= 16;
  pRost.drawText(
    "Instructor Attestation: I verify all passing candidates completed cognitive & hands-on requirements.",
    { x: MARGIN_X, y: yRo, size: 8.5, font: fontReg, color: SOFT }
  );
  pRost.drawText("Instructor Signature: ___________________________________________   Date: _______________", {
    x: MARGIN_X,
    y: yRo - 16,
    size: 9,
    font: fontBold,
    color: NAVY,
  });

  // =========================================================================
  // APPLY CONSISTENT HEADERS & FOOTERS ON ALL PAGES
  // =========================================================================
  const totalPages = pages.length;
  pages.forEach((pg, idx) => {
    const pageNum = idx + 1;
    if (pageNum > 1) {
      // Header
      pg.drawText(sanitizeWinAnsi(`ONBOARDOPS CERTIFY INSTRUCTOR MANUAL  |  ${course.title}`), {
        x: MARGIN_X,
        y: PAGE_H - 30,
        size: 8,
        font: fontBold,
        color: SOFT,
      });
      pg.drawLine({
        start: { x: MARGIN_X, y: PAGE_H - 36 },
        end: { x: PAGE_W - MARGIN_X, y: PAGE_H - 36 },
        thickness: 0.6,
        color: BORDER,
      });
    }

    // Footer on every page
    pg.drawLine({
      start: { x: MARGIN_X, y: 40 },
      end: { x: PAGE_W - MARGIN_X, y: 40 },
      thickness: 0.6,
      color: BORDER,
    });
    pg.drawText(sanitizeWinAnsi(`OnboardOps Certify  |  ${course.standardRef}`).slice(0, 78), {
      x: MARGIN_X,
      y: 26,
      size: 7.5,
      font: fontReg,
      color: MUTED,
    });
    const pgLabel = `Page ${pageNum} of ${totalPages}`;
    const pgW = fontBold.widthOfTextAtSize(pgLabel, 8);
    pg.drawText(pgLabel, {
      x: PAGE_W - MARGIN_X - pgW,
      y: 26,
      size: 8,
      font: fontBold,
      color: SOFT,
    });
  });

  const pdfBytes = await pdf.save();
  return new Response(Buffer.from(pdfBytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="OnboardOps-Instructor-Manual-${course.slug}.pdf"`,
      "Cache-Control": "no-store",
    },
  });
}
