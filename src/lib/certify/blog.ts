export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  readTimeMins: number;
  author: string;
  relatedCourseSlug: string;
  relatedCourseTitle: string;
  sections: BlogSection[];
};

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "aha-vs-red-cross-vs-online-cpr",
    title: "AHA vs. Red Cross vs. Online CPR: What Employers Look For",
    description:
      "A practical breakdown of American Heart Association, American Red Cross, and online ILCOR-aligned CPR certifications—and how to know which credential your employer or licensing board requires.",
    category: "CPR & Emergency",
    publishedAt: "2026-11-12",
    readTimeMins: 6,
    author: "OnboardOps Editorial Team",
    relatedCourseSlug: "standard-cpr-aed",
    relatedCourseTitle: "Standard - CPR / AED",
    sections: [
      {
        heading: "Why the Clinical Science Is Almost Identical",
        paragraphs: [
          "Job seekers are often surprised to learn that the American Heart Association (AHA), the American Red Cross, and modern online CPR curricula all draw from the same underlying evidence base: the International Liaison Committee on Resuscitation (ILCOR) Consensus on Science with Treatment Recommendations.",
          "Across all three pathways, core resuscitation metrics are standardized: 100–120 compressions per minute, 2.0–2.4 inches (5–6 cm) of adult depth, full chest recoil, minimal pauses (<10 seconds), a 30:2 single-rescuer ratio, and immediate AED deployment as soon as a device arrives.",
        ],
      },
      {
        heading: "How Employers & Regulators Actually Differentiate Credentials",
        paragraphs: [
          "When an employer or state licensing board asks for CPR or BLS certification, the deciding factor is rarely the clinical content—it is whether the role legally or contractually requires an in-person hands-on skills check.",
        ],
        bullets: [
          "Acute Care & Clinical Roles (RNs, EMTs, Dentists, Medical Assistants): Hospitals and clinical boards almost always mandate an AHA BLS Provider card or Red Cross BLS credential with an in-person manikin skills evaluation.",
          "Childcare, Foster Care & State-Licensed Facilities: Many state departments of health or education specify approved providers or require blended learning (online coursework plus an in-person skills session).",
          "General Workplace, Hospitality, Fitness & Lay Responders: Under OSHA 29 CFR 1910.151 and general corporate onboarding policies, many employers accept verifiable online CPR/AED and First-Aid training—especially for office teams, coaches, warehouse staff, and remote workers.",
        ],
      },
      {
        heading: "Evaluating an Online CPR Certificate Before You Enroll",
        paragraphs: [
          "If your employer accepts online certification, make sure the program is transparent about its standards, assessment rigor, and verification. A credible online credential should never hide behind vague claims.",
        ],
        bullets: [
          "Explicitly cites ILCOR and AHA/ECC guidelines rather than outdated protocols (for example, CAB sequence instead of ABC, and 2.0–2.4 in depth).",
          "Requires a passing exam score (such as 85%–90%) rather than granting an instant certificate without testing.",
          "Provides a unique certificate ID and a public verification lookup so HR teams can confirm authenticity in seconds.",
          "Is upfront about scope—clearly stating when an in-person hands-on skills check is required for clinical licensure.",
        ],
      },
      {
        heading: "Bottom Line: Ask One Question Before Paying",
        paragraphs: [
          "Before paying $70–$120 for a class, ask your HR coordinator or licensing board one direct question: 'Do you require an in-person hands-on skills check, or do you accept verifiable online ILCOR/AHA-aligned certification?' If online training is accepted, you can study thoroughly, pass the exam, and verify your certificate at zero cost.",
        ],
      },
    ],
  },
  {
    slug: "fda-food-code-temperature-danger-zone",
    title: "FDA Food Code: Temperature Danger Zone & Two-Stage Cooling",
    description:
      "Master the 41°F–135°F Temperature Danger Zone, the 4-hour cumulative limit, and the exact 2-hour + 4-hour two-stage cooling rule required by the FDA Food Code.",
    category: "Food Safety",
    publishedAt: "2026-11-19",
    readTimeMins: 5,
    author: "OnboardOps Editorial Team",
    relatedCourseSlug: "food-handler",
    relatedCourseTitle: "Food Handler Certification",
    sections: [
      {
        heading: "What Is the Temperature Danger Zone?",
        paragraphs: [
          "Under the FDA Food Code, the Temperature Danger Zone spans from 41°F to 135°F (5°C to 57°C). Within this window, pathogenic bacteria—such as Salmonella, Clostridium perfringens, Staphylococcus aureus, and Bacillus cereus—can double every 20 minutes under ideal moisture and nutrient conditions.",
          "Bacteria multiply fastest in the middle of the danger zone between 70°F and 125°F (21°C to 52°C). That is why cold Time/Temperature Control for Safety (TCS) foods must stay at 41°F or below, and hot TCS foods must be held at 135°F or above.",
        ],
      },
      {
        heading: "The 4-Hour Cumulative Rule",
        paragraphs: [
          "Time in the Temperature Danger Zone is cumulative—it does not reset when food is placed back into a walk-in cooler. Once a TCS food has spent more than 4 total hours between 41°F and 135°F across receiving, prep, and holding, it must be discarded immediately.",
          "If an establishment uses Time as a Public Health Control (TPHC) without temperature control, written procedures must be on file and every container must be clearly labeled with its 4-hour (or 6-hour for cold food ≤70°F) discard timestamp.",
        ],
      },
      {
        heading: "Why Two-Stage Cooling Trips Up Even Experienced Kitchens",
        paragraphs: [
          "Putting a deep, 5-gallon stockpot of hot soup or chili directly into a walk-in refrigerator is one of the most common—and dangerous—health inspection violations. The outer layer cools while the center stays at 90°F–110°F for hours, allowing heat-resistant bacterial spores to germinate.",
        ],
        bullets: [
          "Stage 1 (2 Hours): Cool hot TCS food from 135°F down to 70°F (21°C) within 2 hours.",
          "Stage 2 (4 Hours): Cool from 70°F down to 41°F (5°C) within an additional 4 hours (6 hours total).",
          "Corrective Action: If food has not reached 70°F by the 2-hour mark, you must either reheat it to 165°F for 15 seconds and restart cooling with a faster method, or discard it.",
        ],
      },
      {
        heading: "Four Proven Ways to Cool Food Safely",
        paragraphs: [
          "To pass Stage 1 consistently, combine surface-area expansion with active heat transfer before moving food into cold storage:",
        ],
        bullets: [
          "Divide large batches into shallow stainless-steel hotel pans (2 to 4 inches deep) rather than deep plastic buckets.",
          "Place containers in an ice-water bath and stir frequently to pull heat from the core.",
          "Use sanitized ice paddles (frozen water-filled paddles) or add clean ice directly as a recipe ingredient.",
          "Leave pans loosely covered or uncovered on upper racks during active cooling (protected from overhead contamination) until the food reaches 41°F.",
        ],
      },
    ],
  },
  {
    slug: "osha-bloodborne-pathogens-1910-1030",
    title: "OSHA 29 CFR 1910.1030 Bloodborne Pathogens Explained",
    description:
      "A clear guide to OSHA's Bloodborne Pathogens Standard: Exposure Control Plans, HBV/HCV/HIV risks, Hepatitis B vaccination rules, and post-exposure steps.",
    category: "Healthcare & BLS",
    publishedAt: "2026-11-28",
    readTimeMins: 6,
    author: "OnboardOps Editorial Team",
    relatedCourseSlug: "bloodborne-pathogens",
    relatedCourseTitle: "Bloodborne Pathogens",
    sections: [
      {
        heading: "Who Is Covered by 29 CFR 1910.1030?",
        paragraphs: [
          "OSHA's Bloodborne Pathogens Standard (29 CFR 1910.1030) applies to every employee who has reasonably anticipated skin, eye, mucous membrane, or parenteral (needlestick/cut) contact with human blood or Other Potentially Infectious Materials (OPIM) as part of their job.",
          "That extends well beyond hospitals: dental offices, tattoo and piercing studios, school nurses, designated workplace first-aid responders, custodial staff, laundry workers, and laboratory technicians are all covered.",
        ],
      },
      {
        heading: "The Three Major Pathogens & Why HBV Is So Resilient",
        paragraphs: [
          "Training focuses primarily on Hepatitis B Virus (HBV), Hepatitis C Virus (HCV), and Human Immunodeficiency Virus (HIV):",
        ],
        bullets: [
          "Hepatitis B (HBV): Carries the highest needlestick transmission risk (6%–30% in unvaccinated workers) and can survive in dried blood on surfaces at room temperature for at least 7 days. Fortunately, it is preventable through the Hepatitis B vaccine.",
          "Hepatitis C (HCV): The most common chronic bloodborne infection in the U.S. There is no vaccine, making engineering controls and PPE essential, though modern antiviral treatments can cure most infections.",
          "HIV: Fragile outside the body, but occupational exposures require urgent medical evaluation for Post-Exposure Prophylaxis (PEP) ideally within 2 hours (and no later than 72 hours).",
        ],
      },
      {
        heading: "Mandatory Employer Obligations",
        paragraphs: [
          "OSHA places clear, non-negotiable duties on covered employers at zero cost to the worker:",
        ],
        bullets: [
          "Maintain a written Exposure Control Plan (ECP), reviewed and updated at least annually with frontline worker input on safer medical devices.",
          "Provide initial training upon assignment and annual refresher training during paid working hours (retaining training records for 3 years).",
          "Offer the free Hepatitis B vaccination series within 10 working days of initial assignment (employees who decline must sign an OSHA declination form but can request the vaccine later at no cost).",
          "Provide, clean, and replace appropriate PPE (nitrile gloves, face shields, gowns) and biohazard-labeled, puncture-resistant sharps containers.",
        ],
      },
      {
        heading: "Immediate Steps After an Exposure Incident",
        paragraphs: [
          "If a needlestick, cut, or splash occurs, act immediately: wash needlesticks and skin cuts with soap and water, flush nose or mouth splashes with water, and irrigate eyes with clean water or saline for at least 15 minutes. Report the incident to your supervisor right away so confidential post-exposure medical evaluation and PEP (if indicated) can begin without delay.",
        ],
      },
    ],
  },
  {
    slug: "why-free-safety-certification-matters",
    title: "Why Basic Life-Saving & Safety Training Should Be Free",
    description:
      "Paywalls around basic CPR, First-Aid, Food Safety, and OSHA education hurt workers and communities. Here is why open-access safety certification matters.",
    category: "Mission & Policy",
    publishedAt: "2026-12-05",
    readTimeMins: 4,
    author: "OnboardOps Editorial Team",
    relatedCourseSlug: "cpr-aed-first-aid",
    relatedCourseTitle: "CPR / AED / First-Aid",
    sections: [
      {
        heading: "The Hidden Cost of Compliance Paywalls",
        paragraphs: [
          "Every year, millions of hourly workers—restaurant servers, warehouse associates, childcare aides, camp counselors, and gig workers—are told they need a Food Handler card, CPR/AED certificate, or Bloodborne Pathogens training before they can start a shift.",
          "Too often, that onboarding requirement comes with a $30 to $100 paywall before a worker has even earned their first paycheck. For someone starting a new job or switching industries, paying out-of-pocket for basic safety knowledge is an unnecessary barrier.",
        ],
      },
      {
        heading: "Bystander Readiness Saves Lives Everywhere",
        paragraphs: [
          "More than 350,000 out-of-hospital cardiac arrests occur each year in the United States, and immediate bystander CPR can double or triple a victim's chance of survival. Yet fewer than half of victims receive bystander CPR before EMS arrives.",
          "When CPR, choking relief, bleeding control, and mental health de-escalation training are locked behind expensive portals, fewer people learn them. Making standards-aligned safety education free and accessible increases the number of trained responders in homes, schools, restaurants, and offices.",
        ],
      },
      {
        heading: "How Free Training Still Upholds Strict Standards",
        paragraphs: [
          "Free does not mean watered down. Every course on OnboardOps Certify is built directly from published public-health and regulatory frameworks—ILCOR & AHA/ECC guidelines, OSHA 29 CFR standards, the FDA Food Code, HHS HIPAA rules, and SAMHSA crisis guidance.",
        ],
        bullets: [
          "Full-length multi-module study guides with exact clinical and regulatory numbers—no artificial timers or paywalled study sheets.",
          "Interactive knowledge checks inside lessons to reinforce key concepts before the final exam.",
          "Proctored-style passing thresholds (85%–90%) so every certificate reflects genuine comprehension.",
          "Instant, tamper-evident certificate IDs that employers can verify online at any time for free.",
        ],
      },
      {
        heading: "A Clear Promise: Free Education, Honest Boundaries",
        paragraphs: [
          "We also believe in complete transparency: online training cannot replace hands-on manikin practice when a hospital or state board legally requires an in-person skills check. By being honest about where online certification fits—and keeping every study guide, exam, and certificate 100% free—we help workers get onboarded faster and make communities safer.",
        ],
      },
    ],
  },
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
