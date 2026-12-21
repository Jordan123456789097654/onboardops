import type { CourseCategory } from "./courses";

export type EquipmentItem = {
  name: string;
  purpose: string;
  estPrice: string;
  url: string;
  category: "CPR & Emergency" | "Healthcare & BLS" | "Food Safety" | "Workplace & OSHA" | "All";
};

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    name: "QCPR / Feedback Adult CPR Manikin (4-Pack)",
    purpose: "Real-time depth (2.0-2.4 in), rate (100-120/min), and full chest recoil feedback for hands-on compression drills.",
    estPrice: "$580 - $750",
    url: "https://shopcpr.heart.org",
    category: "CPR & Emergency",
  },
  {
    name: "AED Training Unit with Adult & Pediatric Pads",
    purpose: "Simulates shockable/non-shockable rhythms, voice prompts, and pad placement without live electrical discharge.",
    estPrice: "$120 - $195",
    url: "https://www.redcross.org/store",
    category: "CPR & Emergency",
  },
  {
    name: "Infant CPR & Choking Manikin",
    purpose: "Supports two-finger/two-thumb infant compressions and 5 back-slap / 5 chest-thrust choking relief practice.",
    estPrice: "$135 - $210",
    url: "https://www.amazon.com/s?k=infant+cpr+choking+manikin+with+feedback",
    category: "CPR & Emergency",
  },
  {
    name: "CPR Pocket Masks & One-Way Valve Replacement Pack",
    purpose: "Individual barrier masks and disposable one-way valves for sanitary rescue breathing drills.",
    estPrice: "$12 - $45",
    url: "https://www.redcross.org/store",
    category: "CPR & Emergency",
  },
  {
    name: "Epinephrine Auto-Injector & Naloxone Training Devices",
    purpose: "Needle-free trainer units for anaphylaxis and opioid overdose response simulations.",
    estPrice: "$25 - $60",
    url: "https://www.amazon.com/s?k=epinephrine+auto+injector+trainer",
    category: "CPR & Emergency",
  },
  {
    name: "Bag-Valve-Mask (BVM) Resuscitator Trainer (Adult & Pediatric)",
    purpose: "Two-rescuer airway management, E-C clamp mask seal, and tidal volume control practice for BLS.",
    estPrice: "$35 - $75",
    url: "https://shopcpr.heart.org",
    category: "Healthcare & BLS",
  },
  {
    name: "High-Feedback BLS Manikin with Lung Bags & Airway Head",
    purpose: "Supports head-tilt/chin-lift, jaw thrust, visible chest rise, and two-rescuer 30:2 / 15:2 cycles.",
    estPrice: "$190 - $340",
    url: "https://shopcpr.heart.org",
    category: "Healthcare & BLS",
  },
  {
    name: "OSHA Bloodborne Pathogens Spill Cleanup & PPE Kit",
    purpose: "Demonstrates safe PPE donning/doffing, biohazard bagging, and EPA-registered disinfectant spill containment.",
    estPrice: "$35 - $65",
    url: "https://www.grainger.com/search?searchQuery=bloodborne+pathogen+spill+kit",
    category: "Healthcare & BLS",
  },
  {
    name: "Digital Instant-Read Probe Food Thermometer (NSF)",
    purpose: "Calibrated ice-point (32 F) and boiling-point (212 F) verification and internal cooking temp checks.",
    estPrice: "$20 - $45",
    url: "https://www.webstaurantstore.com/search/digital-probe-thermometer.html",
    category: "Food Safety",
  },
  {
    name: "Quaternary Ammonium & Chlorine Sanitizer Test Strips",
    purpose: "Hands-on ppm concentration verification for 3-compartment sink sanitizing and food-contact surfaces.",
    estPrice: "$10 - $22",
    url: "https://www.webstaurantstore.com/search/sanitizer-test-strips.html",
    category: "Food Safety",
  },
  {
    name: "Glo Germ Handwashing & Cross-Contamination UV Kit",
    purpose: "Visualizes proper 20-second handwashing, glove-change hygiene, and surface cross-contamination.",
    estPrice: "$45 - $85",
    url: "https://www.amazon.com/s?k=glo+germ+gel+uv+light+kit",
    category: "Food Safety",
  },
  {
    name: "OSHA HazCom GHS Safety Data Sheet (SDS) Binder & Labels",
    purpose: "Physical SDS station and secondary container GHS pictogram labeling exercises.",
    estPrice: "$28 - $55",
    url: "https://www.grainger.com/search?searchQuery=sds+binder+ghs+labels",
    category: "Workplace & OSHA",
  },
  {
    name: "Lockout/Tagout (LOTO) & PPE Demonstration Kit",
    purpose: "Padlocks, hasps, tags, safety glasses, and cut-resistant gloves for hazard control walkthroughs.",
    estPrice: "$55 - $120",
    url: "https://www.grainger.com/search?searchQuery=lockout+tagout+training+kit",
    category: "Workplace & OSHA",
  },
  {
    name: "70% Isopropyl Alcohol Wipes, Nitrile Gloves & Manikin Sanitizer",
    purpose: "Required between-student equipment disinfection and universal barrier precautions during every class.",
    estPrice: "$18 - $40",
    url: "https://www.grainger.com/search?searchQuery=nitrile+gloves+alcohol+wipes",
    category: "All",
  },
  {
    name: "Digital Stopwatch / Metronome (100-120 BPM) & Clipboard Set",
    purpose: "Maintains strict drill timing, compression cadence, and evaluator checkoff organization.",
    estPrice: "$15 - $30",
    url: "https://www.amazon.com/s?k=digital+stopwatch+clipboard+bulk",
    category: "All",
  },
];

export function getRecommendedEquipment(category: CourseCategory): EquipmentItem[] {
  const specific = EQUIPMENT_CATALOG.filter((item) => item.category === category);
  const universal = EQUIPMENT_CATALOG.filter((item) => item.category === "All");
  return [...specific, ...universal];
}
