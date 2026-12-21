export type CourseCategory = "CPR & Emergency" | "Healthcare & BLS" | "Food Safety" | "Workplace & OSHA";

export type Lesson = {
  title: string;
  summary: string;
  points: string[];
  knowledgeCheck?: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
};

export type Question = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic?: string;
};

export type Course = {
  slug: string;
  title: string;
  category: CourseCategory;
  featured?: boolean;
  validYears: 1 | 2 | 3;
  standardRef: string;
  highlights: [string, string];
  durationMins: number;
  passPct: number;
  lessons: Lesson[];
  questions: Question[];
};

const CPR_LESSONS: Lesson[] = [
  {
    title: "Scene Safety, Responsiveness & Emergency Activation (ILCOR/AHA)",
    summary: "Per ILCOR and AHA/ECC guidelines, every resuscitation begins with scene safety, rapid recognition of cardiac arrest, and immediate activation of EMS.",
    points: [
      "Survey the environment for immediate hazards—traffic, downed power lines, standing water, fire, chemical spills, or violence—before approaching any victim; an injured rescuer cannot help anyone.",
      "If the scene becomes unsafe at any point, move the victim only if necessary using a rapid drag (clothes or blanket drag) while supporting the head and neck as much as possible.",
      "Tap the victim's shoulders firmly and shout, \"Are you okay?\" while simultaneously scanning the chest and abdomen for normal breathing for at least 5 seconds and no more than 10 seconds.",
      "Agonal gasps (occasional, irregular gasping, snorting, or sighing) occur in up to 40% of early cardiac arrests and are NOT normal breathing; treat them as cardiac arrest and initiate CPR immediately.",
      "Direct a specific bystander by making eye contact and pointing: \"You in the blue shirt—call 911, tell them we have an unresponsive adult, and bring the nearest AED right now.\"",
      "If you are completely alone with a mobile phone, dial 911 on speakerphone immediately, leave the victim only if necessary to retrieve a nearby AED, and begin chest compressions without delay.",
    ],
    knowledgeCheck: {
      prompt: "You find an unresponsive adult who is making occasional, irregular gasping sounds. What should you do?",
      options: [
        "Place them in the recovery position and monitor breathing for 2 minutes",
        "Treat agonal gasps as cardiac arrest, activate 911, and start CPR immediately",
        "Give two rescue breaths and wait for EMS",
        "Check a radial pulse for 30 seconds before acting",
      ],
      correctIndex: 1,
      explanation: "Agonal gasps are not normal breathing; they are a sign of cardiac arrest requiring immediate 911 activation and CPR.",
    },
  },
  {
    title: "High-Quality Adult Chest Compressions & Perfusion Mechanics",
    summary: "Consistent depth, rate, full recoil, and >80% chest compression fraction maintain coronary and cerebral perfusion pressure during cardiac arrest.",
    points: [
      "Position the victim flat on their back (supine) on a firm, flat surface; if they are on a soft mattress, lower them to the floor or slide a CPR backboard underneath.",
      "Place the heel of one hand on the lower half of the sternum (center of the chest, between the nipples), place your second hand on top, interlace fingers, and keep fingers lifted off the ribs.",
      "Lock your elbows and align your shoulders directly over your hands so you use upper-body weight rather than arm strength; push hard and fast at 100 to 120 compressions per minute.",
      "Achieve an adult compression depth of 2.0 to 2.4 inches (5 to 6 cm); shallower compressions fail to generate adequate blood flow, while depths exceeding 2.4 inches (6 cm) increase injury risk.",
      "Allow complete chest recoil after every single compression without leaning on the chest wall; incomplete recoil elevates intrathoracic pressure and prevents the heart from refilling.",
      "Minimize all interruptions in compressions to under 10 seconds (<10 s) and target a chest compression fraction (CCF) above 80% throughout the resuscitation.",
    ],
    knowledgeCheck: {
      prompt: "What is the target compression depth and rate for an adult in cardiac arrest?",
      options: [
        "1.0 to 1.5 inches at 80–100 compressions/min",
        "2.0 to 2.4 inches (5–6 cm) at 100–120 compressions/min",
        "At least 3 inches at 140 compressions/min",
        "1.5 inches at 60–80 compressions/min",
      ],
      correctIndex: 1,
      explanation: "ILCOR/AHA guidelines specify 2.0 to 2.4 inches (5 to 6 cm) depth at a rate of 100 to 120 compressions per minute with full chest recoil.",
    },
  },
  {
    title: "Pediatric (Child & Infant) CPR Modifications",
    summary: "Children and infants most often suffer cardiac arrest secondary to respiratory failure or shock, requiring age-specific compression techniques.",
    points: [
      "Child definitions for lay and standard CPR: age 1 year to puberty (signs of puberty include chest/underarm hair in males or breast development in females); Infant is under 1 year of age (excluding newborns).",
      "For a child, compress the lower half of the sternum using either one or two hands depending on the child's size, to a depth of approximately 2 inches (5 cm), or about one-third the anteroposterior chest diameter.",
      "For an infant, place two fingers (middle and ring) just below the nipple line on the center of the chest, or use the two-thumb encircling hands technique when two rescuers are present.",
      "Compress an infant's chest to a depth of approximately 1.5 inches (4 cm), or one-third the anteroposterior diameter of the chest, at the same 100 to 120 compressions per minute rate.",
      "If you are alone and witness a sudden collapse in a child or infant, call 911 and retrieve an AED immediately; if the arrest was unwitnessed (likely asphyxial), perform 2 minutes (5 cycles of 30:2) of CPR before leaving to call 911.",
      "Never compress over the xiphoid process (the tip of the breastbone) or over the ribs, as this can cause laceration of the liver or spleen in pediatric patients.",
    ],
  },
  {
    title: "Rescue Breathing, Barrier Devices & Airway Management",
    summary: "When trained and equipped with a barrier device, combine compressions with effective ventilations while preventing gastric inflation.",
    points: [
      "Open the airway using the head-tilt/chin-lift maneuver: place one hand on the forehead to tilt the head back and two fingers of the other hand under the bony part of the chin (avoid pressing soft tissue under the neck).",
      "If a cervical spine injury is suspected and you are trained in advanced maneuvers, use a jaw-thrust without head extension; otherwise, if the airway remains obstructed, prioritize opening the airway.",
      "For single-rescuer CPR across all ages (adult, child, infant), deliver 30 compressions followed by 2 rescue breaths; if untrained or unwilling to give breaths, perform continuous hands-only compressions.",
      "Pinch the victim's nose shut (for adults/children), create an airtight seal with a pocket mask or face shield, and deliver each breath over 1 second—stopping as soon as visible chest rise occurs.",
      "Avoid excessive volume or forceful breaths: over-ventilation forces air into the stomach (gastric inflation), increasing the risk of vomiting and aspiration and reducing venous return to the heart.",
      "For infants, place your mouth or infant mask over both the infant's mouth and nose simultaneously and deliver gentle puffs over 1 second just enough to make the chest visibly rise.",
    ],
  },
  {
    title: "Automated External Defibrillator (AED) Operation & Special Situations",
    summary: "Every minute without defibrillation reduces survival from shockable rhythms by 7–10%; rapid, safe AED deployment is critical.",
    points: [
      "Power on the AED immediately upon arrival and follow its voice and visual prompts; one rescuer should continue chest compressions while the second rescuer prepares and applies the pads.",
      "Bare the chest completely and wipe away sweat or water with a towel; if the victim is lying in a puddle, move them to a dry area before delivering a shock.",
      "Adult pad placement: place one pad on the upper-right chest just below the collarbone, and the second pad on the lower-left ribcage a few inches below the left armpit (anterior-lateral placement).",
      "Use pediatric pads or a pediatric attenuator key for children under 8 years old or weighing less than 55 lbs (25 kg); if unavailable, use adult pads placed anterior-posterior (front chest and center of back) so pads never touch.",
      "Special situations: remove transdermal medication patches with a gloved hand and wipe the skin; shave excessive chest hair if pads do not stick; place pads at least 1 inch away from an implanted pacemaker or ICD bulge.",
      "Announce \"Clear!\" loudly and visually verify nobody is touching the patient (including oxygen tubing) before rhythm analysis and before pressing the shock button.",
      "Immediately after a shock is delivered—or if \"No shock advised\" is announced—resume chest compressions starting at 100–120/min without pausing to check a pulse.",
    ],
    knowledgeCheck: {
      prompt: "What should you do immediately after an AED delivers a shock?",
      options: [
        "Check a carotid pulse for 10 seconds",
        "Wait for the AED to re-analyze in 30 seconds",
        "Immediately resume chest compressions at 100–120/min",
        "Turn off the AED and remove the pads",
      ],
      correctIndex: 2,
      explanation: "Resume chest compressions immediately after a shock or 'No shock advised' prompt to minimize interruptions.",
    },
  },
];

const FIRST_AID_LESSONS: Lesson[] = [
  {
    title: "Universal Precautions, PPE, Consent & Primary Assessment (OSHA 29 CFR 1910.151)",
    summary: "Protect yourself from infectious exposure while performing a structured primary assessment aligned with OSHA 29 CFR 1910.151 and ILCOR/AHA First Aid guidelines.",
    points: [
      "Per OSHA 29 CFR 1910.151, workplaces without an infirmary, clinic, or hospital in near proximity must ensure trained first-aid providers and adequate, inspected first-aid supplies are readily available.",
      "Obtain verbal consent from a responsive adult before providing care by stating your name, training level, and what you plan to do; if the person is unresponsive or confused, consent is implied.",
      "Put on disposable nitrile gloves (and eye protection/gown if splashing is possible) before contacting blood or body fluids, and use a CPR barrier mask for rescue breathing.",
      "Remove contaminated gloves safely by pinching the outside of one wrist, peeling it inside-out, holding it in the gloved hand, and sliding bare fingers under the second cuff to peel it off inside-out.",
      "Wash hands thoroughly with soap and running water for at least 20 seconds immediately after glove removal; if soap and water are unavailable, use alcohol-based hand sanitizer until you can wash.",
      "Perform a rapid primary assessment for responsiveness, normal breathing, life-threatening bleeding, and medical alert jewelry; never move an injured person unless they face immediate life-threatening danger.",
    ],
    knowledgeCheck: {
      prompt: "When is consent to provide first aid legally implied?",
      options: [
        "Whenever a coworker is watching",
        "When the victim is unresponsive, confused, or otherwise unable to give consent",
        "Only after a supervisor signs a waiver",
        "Never—you must always wait for written consent",
      ],
      correctIndex: 1,
      explanation: "Consent is implied when an injured or ill person is unresponsive or unable to communicate.",
    },
  },
  {
    title: "Severe Bleeding, Wound Packing, Tourniquets & Shock",
    summary: "Rapid hemorrhage control and early shock management prevent irreversible organ failure.",
    points: [
      "For severe external bleeding, expose the wound and apply firm, continuous direct pressure using sterile gauze or a clean cloth; maintain steady pressure without peeking.",
      "If blood soaks through the initial dressing, place additional sterile dressings directly on top and press harder—never remove the original dressing, as doing so disrupts forming blood clots.",
      "For life-threatening limb bleeding that does not stop with direct pressure (or when multiple injuries prevent sustained pressure), apply a commercial windlass tourniquet 2–3 inches above the wound (never over a joint).",
      "Tighten the tourniquet until bright-red bleeding stops and the distal pulse disappears, secure the windlass, and write the exact time of application on the tourniquet or the victim's forehead; never loosen it before EMS arrives.",
      "For deep junctional wounds (groin, armpit, neck) where a tourniquet cannot be placed, pack the wound tightly with hemostatic or plain sterile gauze and hold continuous direct pressure.",
      "Recognize hypovolemic shock (pale/cool/clammy skin, rapid weak pulse, rapid breathing, confusion, thirst): lay the person flat, cover with a blanket to maintain body temperature, give nothing by mouth, and monitor until EMS arrives.",
    ],
    knowledgeCheck: {
      prompt: "Where should a commercial windlass tourniquet be placed for life-threatening limb bleeding?",
      options: [
        "Directly over the nearest joint",
        "2–3 inches above (proximal to) the wound, never over a joint",
        "Below the wound toward the fingers or toes",
        "Loosely tied and removed every 5 minutes",
      ],
      correctIndex: 1,
      explanation: "Place the tourniquet 2–3 inches above the wound (between the wound and the heart), never over a joint, and do not loosen it before EMS arrives.",
    },
  },
  {
    title: "Thermal, Chemical & Electrical Burns & Eye Emergencies",
    summary: "Correct early burn cooling limits tissue depth and prevents secondary infection.",
    points: [
      "Stop the burning process immediately: for thermal burns, cool the area under cool (not ice-cold) running water for 10 to 20 minutes to dissipate trapped heat.",
      "Remove watches, rings, belts, and non-adherent clothing from the burned area before swelling sets in; if clothing is stuck to the skin, cut around it rather than pulling it off.",
      "Never apply ice, butter, oil, ointment, or toothpaste to a burn, and never pop intact blisters—cover cooled burns loosely with a sterile, non-stick dry dressing or clean plastic wrap.",
      "Seek emergency medical care (call 911) for burns that are large (>10% body surface area), full-thickness (charred or white/leathery), involve the face, hands, feet, groin, or major joints, or involve inhalation of smoke.",
      "For dry chemical burns (such as lime or powdered drain cleaner), brush off dry powder with a gloved hand before flushing continuously with water for at least 15–20 minutes; for liquid chemicals, flush immediately.",
      "For electrical burns, confirm power is shut off before touching the victim, expect both entrance and exit wounds plus potential cardiac arrest, and flush chemical eye splashes from the inner corner outward for 15–20 minutes.",
    ],
  },
  {
    title: "Sudden Medical Emergencies (Stroke, Anaphylaxis, Seizures, Diabetic & Chest Pain)",
    summary: "Early recognition of time-sensitive medical emergencies dramatically improves survival and neurological outcomes.",
    points: [
      "Stroke (FAST): check for Face drooping, Arm weakness (ask them to raise both arms), Speech difficulty (slurred or strange words), and Time to call 911 immediately—record the exact time the person was last known well.",
      "Heart attack / Chest pain: suspect cardiac emergency if a person has chest pressure/squeezing, pain radiating to jaw/arm/back, shortness of breath, or cold sweats; call 911 and, if not allergic and no contraindications, offer 162–325 mg chewed aspirin.",
      "Anaphylaxis (severe allergic reaction with airway swelling, wheezing, hives, or dizziness): assist the person with their epinephrine auto-injector into the outer mid-thigh (hold 3–10 seconds per device label) and call 911; a second dose may be needed in 5–15 minutes.",
      "Seizures: protect the person's head with something soft, clear hard/sharp objects nearby, loosen tight neckwear, time the seizure, and never restrain the person or put anything in their mouth.",
      "Place the seizure victim in the recovery position (on their side) once convulsive movements stop; call 911 if the seizure lasts >5 minutes, repeats without recovery, occurs in water, or is a first-time seizure.",
      "Diabetic hypoglycemia (shakiness, confusion, sweating, irritability): if the person is conscious and able to swallow safely, give 15–20 grams of fast-acting sugar (glucose tablets, 4 oz juice, or regular soda) and recheck in 15 minutes.",
      "Opioid overdose (unresponsive, pinpoint pupils, slow/absent breathing): call 911, administer naloxone (intranasal spray or IM) if available, and begin CPR if pulseless or rescue breathing if a pulse is present.",
    ],
  },
  {
    title: "Choking Relief, Musculoskeletal Injuries & Environmental Emergencies",
    summary: "Structured response to airway obstruction, fractures, and heat/cold illness.",
    points: [
      "Conscious choking adult or child (unable to speak, cough forcefully, or breathe): deliver cycles of 5 firm back blows between the shoulder blades followed by 5 abdominal thrusts (Heimlich) just above the navel.",
      "For a pregnant or markedly obese choking victim, deliver chest thrusts on the center of the breastbone instead of abdominal thrusts; if the victim becomes unresponsive, lower them to the floor, call 911, and start CPR.",
      "During CPR on an unresponsive choking victim, look inside the mouth before giving each set of breaths; remove a visible solid object with a finger sweep, but never perform a blind finger sweep.",
      "Suspected fracture, sprain, or dislocation: immobilize the limb in the position found using a padded splint that secures the joints above and below the injury; apply a cloth-wrapped ice pack for 15–20 minutes.",
      "Heat stroke (core temp >104°F, confusion/altered mental status, hot skin): medical emergency—call 911 and cool rapidly via cold-water immersion or ice packs at the neck, armpits, and groin.",
      "Hypothermia (shivering, slurred speech, confusion): move the person indoors, gently remove wet clothing, insulate from the cold ground, and warm the core (chest, neck, head, groin) gradually—avoid rubbing frostbitten extremities.",
    ],
  },
];

const BBP_LESSONS: Lesson[] = [
  {
    title: "OSHA 29 CFR 1910.1030 Scope, Exposure Control Plan & Definitions",
    summary: "Understand the OSHA Bloodborne Pathogens standard (29 CFR 1910.1030) and employer obligations for workers with occupational exposure.",
    points: [
      "OSHA 29 CFR 1910.1030 applies to all employees with reasonably anticipated skin, eye, mucous membrane, or parenteral contact with human blood or Other Potentially Infectious Materials (OPIM).",
      "OPIM includes semen, vaginal secretions, cerebrospinal/synovial/pleural/peritoneal/pericardial/amniotic fluids, saliva in dental procedures, and any body fluid visibly contaminated with blood.",
      "Every covered employer must establish a written Exposure Control Plan (ECP), review and update it at least annually, and document consideration of safer medical devices with frontline employee input.",
      "Employers must provide initial bloodborne pathogens training at no cost during working hours upon assignment and annual refresher training thereafter, maintaining training records for 3 years.",
      "Under 29 CFR 1910.1030, employers must offer the free Hepatitis B vaccination series to all occupationally exposed employees within 10 working days of initial assignment.",
      "If an employee declines the Hepatitis B vaccine, they must sign a mandatory OSHA declination form, but they retain the right to request and receive the free vaccine at any later time while still covered.",
    ],
    knowledgeCheck: {
      prompt: "Within how many working days of initial assignment must an employer offer the free Hepatitis B vaccination series to occupationally exposed workers?",
      options: [
        "Within 10 working days",
        "Within 30 calendar days",
        "Within 6 months",
        "Only after an exposure incident occurs",
      ],
      correctIndex: 0,
      explanation: "OSHA 29 CFR 1910.1030 requires employers to offer the Hepatitis B vaccination series at no cost within 10 working days of initial assignment.",
    },
  },
  {
    title: "Primary Bloodborne Pathogens (HBV, HCV, HIV) & Transmission",
    summary: "Know the clinical risks, environmental stability, and workplace transmission routes of the three major bloodborne pathogens.",
    points: [
      "The three primary bloodborne pathogens of concern are Hepatitis B Virus (HBV), Hepatitis C Virus (HCV), and Human Immunodeficiency Virus (HIV).",
      "Hepatitis B (HBV) causes acute or chronic liver inflammation, cirrhosis, and liver cancer; it is the most contagious of the three in needlestick exposures (6–30% transmission risk in unvaccinated workers) and is preventable via vaccination.",
      "HBV is extraordinarily hardy outside the body: it can survive in dried blood on environmental surfaces at room temperature for at least 7 days and remain infectious.",
      "Hepatitis C (HCV) is the most common chronic bloodborne infection in the United States; there is currently no vaccine for HCV, though modern antiviral therapies can cure most cases if detected early.",
      "HIV attacks CD4 T-lymphocytes, weakening the immune system; while fragile outside the body, occupational exposures require urgent evaluation for Post-Exposure Prophylaxis (PEP) ideally within 2 hours (and no later than 72 hours).",
      "Workplace transmission requires a portal of entry: parenteral needlesticks/sharps cuts, contact with non-intact skin (chapped skin, dermatitis, cuts, Hangnails), or splashes to mucous membranes (eyes, nose, mouth).",
    ],
    knowledgeCheck: {
      prompt: "How long can Hepatitis B Virus (HBV) survive in dried blood on environmental surfaces at room temperature?",
      options: [
        "Less than 15 minutes",
        "At least 7 days",
        "Up to 2 hours",
        "It dies immediately upon contact with air",
      ],
      correctIndex: 1,
      explanation: "HBV is highly resilient and can remain infectious in dried blood on surfaces at room temperature for at least 7 days.",
    },
  },
  {
    title: "Universal Precautions, Engineering & Work Practice Controls",
    summary: "Treat all human blood and OPIM as infectious regardless of the source individual's perceived health status.",
    points: [
      "Universal Precautions is an infection-control approach in which all human blood and OPIM are treated as if known to be infectious for HBV, HCV, HIV, and other bloodborne pathogens.",
      "Engineering controls are the primary defense that isolate or remove the hazard: self-sheathing needles, needleless IV systems, retractable lancets, and biosafety cabinets.",
      "Sharps disposal containers must be closable, puncture-resistant, leak-proof on the sides and bottom, color-coded red or labeled with the biohazard symbol, and kept upright and replaced before becoming overfilled (typically at the 3/4 fill line).",
      "Work practice controls reduce exposure by changing how tasks are performed: never recap, bend, shear, or break contaminated needles by hand; if recapping is medically required, use a one-handed scoop technique or mechanical device.",
      "Never pick up broken glass contaminated with blood by hand—always use mechanical means such as a brush and dustpan, tongs, or forceps.",
      "Prohibit eating, drinking, smoking, applying cosmetics or lip balm, and handling contact lenses in work areas where there is a reasonable likelihood of occupational exposure.",
    ],
  },
  {
    title: "Personal Protective Equipment (PPE) Selection, Donning & Doffing",
    summary: "Employers must provide, clean, repair, and replace appropriate PPE at no cost to employees.",
    points: [
      "Select PPE based on anticipated exposure: disposable nitrile or vinyl gloves for hand contact, fluid-resistant gowns/aprons for splashes, and surgical masks with eye shields or goggles when aerosolization or splashing is possible.",
      "Cover any cuts, abrasions, or dermatitis on your own hands with waterproof bandages before putting on gloves; inspect gloves for tears before use and double-glove for high-risk procedures.",
      "Replace disposable gloves immediately if they become torn, punctured, or heavily contaminated, and never wash or reuse single-use disposable gloves.",
      "Remove PPE in a sequence that avoids contaminating skin or clothing: remove gloves first (inside-out), then face shield/goggles, then gown (turning contaminated side inward), and finally mask by the ties/ear loops.",
      "Always remove all PPE before leaving the work area and place contaminated disposable PPE in designated biohazard waste containers.",
      "Wash hands immediately with soap and running water after removing gloves or other PPE, or use an antiseptic hand cleanser if handwashing facilities are temporarily unavailable, followed by soap and water as soon as feasible.",
    ],
  },
  {
    title: "Decontamination, Regulated Waste & Post-Exposure Protocol",
    summary: "Proper spill cleanup, regulated waste handling, and rapid post-exposure medical evaluation protect the entire workforce.",
    points: [
      "Clean and decontaminate all blood or OPIM spills immediately while wearing appropriate PPE using an EPA-registered tuberculocidal disinfectant (or EPA List B/D/E/F product) or a freshly prepared 1:10 household bleach-to-water solution.",
      "Allow the disinfectant to remain wet on the surface for the manufacturer's full contact time (typically 1–10 minutes) before wiping up with disposable absorbent towels.",
      "Regulated biohazard waste includes liquid or semi-liquid blood/OPIM, items that would release blood if compressed, caked dried blood that could flake off, and contaminated sharps.",
      "Place regulated waste in closeable, leak-proof red bags or containers displaying the fluorescent orange-red biohazard symbol; double-bag if the outside becomes contaminated or punctured.",
      "If an exposure incident occurs: immediately wash needlesticks and skin cuts with soap and water, flush splashes to the nose/mouth with water, and irrigate eyes with clean water or saline for at least 15 minutes.",
      "Report the exposure immediately to your supervisor/occupational health to initiate a confidential post-exposure medical evaluation, source-individual testing (as permitted by law), baseline blood testing, and PEP if indicated.",
      "Employers must maintain confidential employee medical records (including vaccination status and exposure evaluations) for the duration of employment plus 30 years.",
    ],
  },
];

const HEALTHCARE_BLS_LESSONS: Lesson[] = [
  {
    title: "Healthcare Assessment, Pulse Check & Rescue Breathing",
    summary: "Healthcare providers perform simultaneous breathing and central pulse checks within 10 seconds before initiating BLS.",
    points: [
      "Verify scene safety, check responsiveness, activate the emergency response system (call a code / 911 and bring an AED/crash cart), and simultaneously scan for normal breathing and palpate a central pulse.",
      "Check the carotid pulse in adults and children, and the brachial pulse (inner upper arm) or femoral pulse in infants, for at least 5 seconds and no more than 10 seconds.",
      "If a definite pulse is present but normal breathing is absent (respiratory arrest): deliver rescue breathing—1 breath every 6 seconds (10 breaths/min) for adults, or 1 breath every 2–3 seconds (20–30 breaths/min) for infants and children.",
      "During rescue breathing, deliver each breath over 1 second just until visible chest rise occurs, and recheck the central pulse every 2 minutes; if the pulse disappears, start CPR immediately.",
      "In an infant or child with a pulse <60 beats/min and signs of poor perfusion (pale/mottled skin, delayed capillary refill, altered mental status) despite adequate oxygenation/ventilation, initiate chest compressions immediately.",
      "If no definite pulse is felt within 10 seconds (or if you are unsure), begin high-quality chest compressions immediately without further delay.",
    ],
  },
  {
    title: "2-Rescuer BLS, 15:2 Pediatric Ratio, Bag-Mask & Team Dynamics",
    summary: "High-performance ILCOR/AHA resuscitation relies on role clarity, >80% chest compression fraction, <10-second pauses, and compressor rotation.",
    points: [
      "In 2-rescuer adult CPR, maintain a 30:2 compression-to-ventilation ratio until an advanced airway (endotracheal tube or supraglottic airway) is placed.",
      "Once an advanced airway is in place for any age, deliver continuous chest compressions at 100–120/min without pausing for breaths, while the second rescuer delivers 1 breath every 6 seconds (10 breaths/min).",
      "In 2-rescuer child and infant CPR (without an advanced airway), switch to a 15:2 compression-to-ventilation ratio and use the two-thumb encircling hands technique for infants.",
      "Use the E-C clamp technique for bag-mask ventilation: thumb and index finger form a 'C' sealing the mask over the bridge of the nose and chin, while the remaining three fingers form an 'E' lifting the jaw into the mask.",
      "Target a chest compression fraction (CCF) >80% and keep all pauses in compressions (for breaths, rhythm checks, or pad placement) strictly under 10 seconds (<10 s).",
      "Rotate the compressor role every 2 minutes (every 5 cycles of 30:2 or during AED rhythm analysis) with the switch taking less than 5 seconds to prevent rescuer fatigue.",
      "Practice closed-loop communication: the team leader states clear orders by name, the team member repeats the order aloud and confirms completion, and everyone maintains mutual respect and constructive intervention.",
    ],
  },
  {
    title: "Special Resuscitation Scenarios (Opioid Overdose, Choking, Drowning & Pregnancy)",
    summary: "Healthcare providers must adapt BLS algorithms for specific reversible causes and high-risk populations.",
    points: [
      "Suspected opioid overdose: if the patient is unresponsive with respiratory depression and a definite pulse, administer naloxone (intranasal or IM) per protocol while supporting ventilation; if pulseless, prioritize high-quality CPR and AED alongside naloxone.",
      "Severe choking in a responsive infant (<1 year): support the head and jaw, hold the infant face-down tilted lower than the chest, and alternate 5 firm back slaps between the shoulder blades with 5 chest thrusts (two fingers on the lower sternum).",
      "Drowning / submersion arrest: hypoxia is the primary cause of arrest; prioritize immediate rescue breaths/oxygenation alongside compressions (30:2 or 15:2) rather than hands-only CPR, and dry the chest thoroughly before applying AED pads.",
      "Pregnant patient in cardiac arrest (visible uterine fundus at or above the umbilicus, ~20+ weeks): perform continuous manual left uterine displacement (LUD) by pushing the uterus to the patient's left to relieve aortocaval compression and improve venous return.",
      "Do not delay defibrillation for a pregnant patient—standard AED pad placement and energy levels are safe for both mother and fetus.",
      "After Return of Spontaneous Circulation (ROSC), avoid hyperoxia (titrate oxygen to SpO2 92–98%), avoid hyperventilation (target 10 breaths/min), monitor blood pressure, and prepare for targeted temperature management and 12-lead ECG.",
    ],
  },
];

const FOOD_HANDLER_LESSONS: Lesson[] = [
  {
    title: "Personal Hygiene, Handwashing & Employee Health (FDA Food Code)",
    summary: "Food handlers are the primary line of defense against foodborne illness outbreaks caused by norovirus, Salmonella, and Hepatitis A.",
    points: [
      "Wash hands at a dedicated handwashing sink (never a prep or dish sink) using warm running water, soap, and a single-use paper towel or air dryer; the entire process must take at least 20 seconds (scrub with soap for 10–15 seconds).",
      "Scrub palms, backs of hands, between fingers, forearms, and under fingernails; turn off the faucet using a paper towel to avoid recontaminating clean hands.",
      "Always wash hands before starting work, before putting on single-use gloves, after using the restroom (and again upon entering the kitchen if required), after touching hair/face, handling raw meat/poultry/seafood, taking out trash, or handling money.",
      "Never touch ready-to-eat (RTE) food with bare hands—always use single-use gloves, tongs, deli tissue, or spatulas; change gloves whenever they tear, become soiled, or when switching tasks (e.g., raw meat to produce).",
      "Keep fingernails trimmed short, clean, and free of nail polish or artificial nails (unless wearing intact gloves), remove watches/bracelets/rings (a plain band is allowed), and wear a clean apron and hair restraint.",
      "Report vomiting, diarrhea, jaundice (yellowing of skin/eyes), sore throat with fever, or infected cuts/burns immediately to the Person in Charge (PIC).",
      "Per the FDA Food Code, food handlers with vomiting or diarrhea must be excluded from the establishment until symptom-free for at least 24 hours; workers diagnosed with Norovirus, Hepatitis A, Salmonella Typhi, Shigella, or Shiga toxin-producing E. coli must be excluded and cleared by a medical practitioner.",
    ],
    knowledgeCheck: {
      prompt: "How long must the entire handwashing process take at a dedicated handwashing sink?",
      options: [
        "At least 5 seconds",
        "At least 10 seconds",
        "At least 20 seconds total (with 10–15 seconds of soap scrubbing)",
        "At least 60 seconds of scrubbing",
      ],
      correctIndex: 2,
      explanation: "The FDA Food Code requires at least 20 seconds total for handwashing, including 10–15 seconds of vigorous scrubbing with soap.",
    },
  },
  {
    title: "Time/Temperature Control for Safety (TCS Foods) & Danger Zone",
    summary: "Controlling time and temperature per the FDA Food Code prevents harmful bacteria from multiplying to infectious levels.",
    points: [
      "TCS (Time/Temperature Control for Safety) foods support rapid pathogen growth and include milk/dairy, meat, poultry, fish, shellfish, shell eggs, cooked rice/beans/pasta, baked potatoes, cut melons, cut tomatoes, cut leafy greens, and garlic-in-oil mixtures.",
      "The Temperature Danger Zone is 41°F to 135°F (5°C to 57°C); bacteria multiply most rapidly in the middle of this range between 70°F and 125°F (21°C to 52°C).",
      "Keep cold TCS foods at 41°F (5°C) or below and hot TCS foods at 135°F (57°C) or above at all times during storage, prep, and service.",
      "Never leave TCS food in the Temperature Danger Zone for more than 4 cumulative hours; if food has been between 41°F and 135°F for >4 hours, it must be discarded immediately.",
      "Approved thawing methods (never thaw TCS food on the counter at room temperature): 1) In a refrigerator at ≤41°F, 2) Submerged under cold running water at ≤70°F, 3) In a microwave if cooked immediately afterward, or 4) As part of the continuous cooking process.",
      "Use Time as a Public Health Control (TPHC) only with written procedures: cold food starting at ≤41°F may be held unrefrigerated for up to 6 hours if it never exceeds 70°F, or any food marked with a 4-hour discard time must be thrown out at 4 hours.",
    ],
    knowledgeCheck: {
      prompt: "What is the FDA Food Code Temperature Danger Zone?",
      options: [
        "32°F to 100°F",
        "41°F to 135°F (5°C to 57°C)",
        "45°F to 140°F",
        "50°F to 165°F",
      ],
      correctIndex: 1,
      explanation: "The FDA Food Code Temperature Danger Zone is 41°F to 135°F (5°C to 57°C); cold TCS food must stay at ≤41°F and hot TCS food at ≥135°F.",
    },
  },
  {
    title: "Safe Cooking Temperatures, Holding, Cooling & Reheating",
    summary: "Exact FDA Food Code temperatures and two-stage cooling timelines kill pathogens and prevent spore germination.",
    points: [
      "165°F (74°C) for <1 second (or 15 sec per local code): All poultry (chicken, turkey, duck), stuffed meats/seafood/pasta, stuffing containing meat, microwaved raw animal foods, and all reheated TCS leftovers.",
      "155°F (68°C) for 17 seconds: Ground, minced, or mechanically tenderized/injected meats (ground beef, pork, sausage, gyros), ratites (ostrich/emu), and shell eggs pooled or held for later service.",
      "145°F (63°C) for 15 seconds: Whole seafood/fish, steaks, pork chops, veal, lamb chops, and shell eggs broken for immediate service.",
      "135°F (57°C): Commercially processed, ready-to-eat foods hot-held for service (e.g., canned vegetables, precooked fries) and fruits/vegetables/grains cooked for hot holding.",
      "Reheating for hot holding: TCS food that was cooked and cooled must be reheated to 165°F (74°C) for 15 seconds within 2 hours using a stove, oven, or steamer (never use a steam table or hot-holding unit to reheat).",
      "Two-stage cooling (2h + 4h): Cool hot TCS food from 135°F to 70°F within 2 hours, and then from 70°F to 41°F within an additional 4 hours (6 hours total); if food does not reach 70°F within 2 hours, reheat it to 165°F and restart cooling or discard.",
      "Speed up cooling safely by dividing large batches into shallow stainless-steel pans (≤2–4 inches deep), using ice-water baths with stirring, ice paddles, or blast chillers, and leaving pans loosely covered until cold.",
    ],
    knowledgeCheck: {
      prompt: "Under FDA Food Code two-stage cooling, how quickly must hot TCS food be cooled from 135°F to 70°F, and then to 41°F?",
      options: [
        "135°F to 70°F within 4 hours, then 70°F to 41°F within 2 hours",
        "135°F to 70°F within 2 hours, then 70°F to 41°F within an additional 4 hours (6 hours total)",
        "135°F to 41°F within 8 hours",
        "135°F to 70°F within 1 hour, then 70°F to 41°F within 1 hour",
      ],
      correctIndex: 1,
      explanation: "Two-stage cooling requires 135°F → 70°F within 2 hours and 70°F → 41°F within 4 additional hours (6 hours total).",
    },
  },
  {
    title: "Preventing Cross-Contamination, Storage Order & Allergen Basics",
    summary: "Proper cooler organization, color-coded tools, and allergen awareness prevent pathogen and allergen transfer.",
    points: [
      "Top-to-bottom cooler storage order (arranged by minimum internal cooking temperature, lowest-risk on top to highest-temp on bottom): 1) Ready-to-eat (RTE) foods on top, 2) Seafood (145°F), 3) Whole cuts of beef/pork (145°F), 4) Ground meat/fish (155°F), 5) Whole & ground poultry (165°F) on the bottom shelf.",
      "Store all food at least 6 inches (15 cm) off the floor, away from walls, and never under leaking pipes or sewer lines; practice FIFO (First-In, First-Out) by placing newer deliveries behind older stock.",
      "Use separate, color-coded cutting boards, knives, and prep tables for raw proteins versus ready-to-eat produce; never wash raw chicken in a prep sink (splashing spreads Campylobacter and Salmonella up to 3 feet).",
      "Store ice scoops in clean, covered containers outside the ice machine—never leave the scoop buried in the ice bin, and never use a drinking glass to scoop ice.",
      "Know the Big 9 major food allergens (Milk, Eggs, Fish, Crustacean Shellfish, Tree Nuts, Peanuts, Wheat, Soybeans, Sesame) and never use the same fryer oil, grill surface, or gloves for allergen-free orders.",
      "Keep all chemicals, sanitizers, and cleaning tools stored in a separate area below and away from food, utensils, and single-service items.",
    ],
  },
  {
    title: "Cleaning, Sanitizing, 3-Compartment Sink & Thermometer Calibration",
    summary: "Cleaning removes visible soil, while sanitizing reduces pathogens on food-contact surfaces to safe levels.",
    points: [
      "Food-contact surfaces (cutting boards, slicers, prep tables) must be washed, rinsed, and sanitized after each use, when switching from raw to RTE foods, or at least every 4 hours during continuous use.",
      "Three-compartment sink sequence: Scrape/pre-rinse → 1) Wash in hot detergent water (≥110°F / 43°C), 2) Rinse in clean warm water, 3) Sanitize in approved chemical solution (or ≥171°F water for 30 sec), 4) Air dry upside-down (never towel dry).",
      "Verify chemical sanitizer concentration with test strips: Chlorine (bleach) = 50–100 ppm at ≥75°F for 7–10 seconds; Quaternary Ammonium (Quat) = 150–400 ppm per manufacturer label for 30 seconds; Iodine = 12.5–25 ppm for 30 seconds.",
      "High-temperature dishmachines must reach a final sanitizing rinse temperature of at least 180°F (82°C) at the manifold (or 160°F/71°C on the dish surface) verified with a max-registering thermometer or heat-sensitive tape.",
      "Calibrate bimetallic stemmed and digital probe thermometers regularly (daily or after dropping) using the ice-point method: submerge the sensing area in a 50/50 crushed-ice and water slush and adjust to 32°F (0°C).",
      "Always sanitize thermometer probes with an alcohol wipe or sanitizer solution before and after every temperature check, and insert the probe into the thickest part of the food away from bone or pan walls.",
    ],
  },
];

const FOOD_MANAGER_EXTRA_LESSONS: Lesson[] = [
  {
    title: "Active Managerial Control (AMC), 7 HACCP Principles & Specialized Processes",
    summary: "Certified Food Protection Managers design proactive systems that eliminate the five CDC risk factors before food reaches the guest.",
    points: [
      "Active Managerial Control (AMC) targets the 5 most common CDC risk factors for foodborne illness: 1) Improper holding temperatures, 2) Inadequate cooking, 3) Contaminated equipment, 4) Food from unsafe sources, and 5) Poor personal hygiene.",
      "The 7 HACCP Principles: 1) Conduct a hazard analysis, 2) Determine Critical Control Points (CCPs), 3) Establish critical limits, 4) Establish monitoring procedures, 5) Identify corrective actions, 6) Verify the system is working, 7) Establish recordkeeping and documentation.",
      "A Critical Control Point (CCP) is a step where a hazard can be prevented, eliminated, or reduced to safe levels (e.g., cooking raw chicken to 165°F); a critical limit is the measurable boundary (165°F for 15 sec).",
      "Specialized processes such as Reduced Oxygen Packaging (ROP/vacuum sealing), curing, smoking for preservation, fermenting, or sprouting require a regulatory variance and a written HACCP plan to control Clostridium botulinum and Listeria.",
      "Establish a written vomit and diarrhea cleanup plan with dedicated PPE, EPA-registered norovirus disinfectant (or 1,000–5,000 ppm bleach), disposable mop heads, and immediate exclusion of contaminated food within 25 feet.",
      "Conduct routine self-inspections using temperature logs, sanitizer logs, and cooling charts, and train staff continuously with documented corrective actions whenever a critical limit is missed.",
    ],
  },
  {
    title: "Purchasing, Receiving Inspections, Pest Control & Regulatory Compliance",
    summary: "Prevent hazards at the loading dock and maintain a pest-free, inspection-ready facility.",
    points: [
      "Purchase food only from approved, inspected suppliers (USDA/FDA/state-inspected plants); home-canned or home-prepared foods are strictly prohibited in commercial foodservice.",
      "Receiving temperature standards: Cold TCS foods must arrive at ≤41°F (5°C); live shellstock (oysters, clams, mussels) may arrive at ≤45°F air/50°F internal; milk may arrive at ≤45°F if cooled to 41°F within 4 hours; hot TCS foods at ≥135°F; frozen foods must be rock-solid with no ice crystals or fluid stains.",
      "Inspect shellfish tags carefully: shellstock tags must remain attached to the container until empty and be kept on file for 90 days from the date the last shellfish was sold or served.",
      "Reject deliveries with swollen/dented seams on cans, torn packaging, pest droppings, slimy/off-odor seafood, or missing inspection stamps.",
      "Integrated Pest Management (IPM): deny access (tight door sweeps, self-closing doors, screened vents, sealed wall penetrations), deny food/shelter (6-inch floor clearance, sealed trash, dry floors), and partner with a licensed pest control operator.",
      "Respond to a health inspection professionally: accompany the inspector, take notes, correct minor violations on the spot when possible, and address any Priority (critical) items immediately.",
      "Imminent health hazards—such as sewage backup, loss of hot water, extended power outage, fire, or flood—require immediate closure and notification of the local regulatory authority.",
    ],
  },
];

const ALLERGEN_LESSONS: Lesson[] = [
  {
    title: "The Big 9 Food Allergens & Federal Labeling Laws (FALCPA & FASTER Act)",
    summary: "Under US federal law, nine major allergens account for over 90% of serious food-allergic reactions; even microscopic traces can be fatal.",
    points: [
      "Under the Food Allergen Labeling and Consumer Protection Act (FALCPA, 2004) and the FASTER Act (effective January 1, 2023), the Big 9 major food allergens in the US are: Milk, Eggs, Fish, Crustacean Shellfish, Tree Nuts, Peanuts, Wheat, Soybeans, and Sesame.",
      "Packaged foods must clearly declare any Big 9 allergen in plain English either in the ingredient list (e.g., \"casein (milk)\") or in a \"Contains\" statement immediately following the ingredients; for fish, shellfish, and tree nuts, the specific species (e.g., salmon, shrimp, almond) must be named.",
      "\"May contain\" or \"processed in a facility that also processes...\" advisory statements are voluntary, not regulated by FALCPA, and should still be treated as unsafe for severely allergic guests.",
      "Allergen proteins are heat-stable: cooking, baking, deep-frying, boiling, or freezing does NOT destroy food allergens or make an allergen-containing dish safe.",
      "Recognize hidden allergen names on labels: Milk (whey, casein, ghee, lactose), Eggs (albumin, meringue, mayonnaise), Wheat (semolina, spelt, farina, seitan), Soy (edamame, tamari, tofu, miso), Sesame (tahini, benne, gingelly oil).",
      "Note that molluscan shellfish (clams, oysters, mussels, scallops) are not classified under Crustacean Shellfish in FALCPA, though they can still trigger severe reactions and must be disclosed when asked.",
    ],
    knowledgeCheck: {
      prompt: "Which allergen was most recently added as the 9th major US food allergen under the FASTER Act?",
      options: ["Mustard", "Sesame", "Corn", "Sulfites"],
      correctIndex: 1,
      explanation: "Sesame became the 9th major food allergen under the FASTER Act effective January 1, 2023.",
    },
  },
  {
    title: "Food Allergies vs. Intolerances, Celiac Disease & Anaphylaxis",
    summary: "Distinguish immune-mediated food allergies from digestive intolerances and respond immediately to anaphylaxis.",
    points: [
      "A food allergy is an abnormal immune system response (typically IgE-mediated) to a food protein; even a crumb or trace oil can trigger a systemic, life-threatening reaction.",
      "A food intolerance (such as lactose intolerance) is a digestive system difficulty (lack of an enzyme) that causes discomfort like bloating or cramping, not an immune response or anaphylaxis.",
      "Celiac disease is an autoimmune disorder triggered by gluten (a protein in wheat, barley, and rye) that damages the small intestine; while not IgE anaphylaxis, strict cross-contact prevention is equally mandatory.",
      "Mild-to-moderate allergic symptoms include hives, itching, flushed skin, tingling mouth, mild nausea, or nasal congestion; symptoms can escalate rapidly within minutes.",
      "Anaphylaxis is a severe, life-threatening allergic reaction involving two or more body systems or airway/cardiovascular compromise: swelling of lips/tongue/throat, hoarse voice, wheezing, trouble breathing, dizziness, drop in blood pressure, or loss of consciousness.",
      "Emergency response: call 911 immediately, assist the person with their epinephrine auto-injector into the outer mid-thigh (through clothing if needed, holding 3–10 seconds per device instructions), lay them flat (or seated upright if breathing is difficult), and never give antihistamines as a substitute for epinephrine.",
    ],
    knowledgeCheck: {
      prompt: "What is the first-line emergency medication for anaphylaxis?",
      options: [
        "Oral antihistamine (diphenhydramine)",
        "Epinephrine auto-injector into the outer mid-thigh",
        "Ibuprofen or acetaminophen",
        "A glass of cold water",
      ],
      correctIndex: 1,
      explanation: "Epinephrine is the only first-line treatment for anaphylaxis; antihistamines do not reverse airway swelling or shock.",
    },
  },
  {
    title: "Receiving, Storage, Labeling & Hidden Allergen Sources",
    summary: "Prevent allergen mix-ups before ingredients ever reach the prep line.",
    points: [
      "Read every ingredient label on every delivery—food manufacturers frequently change formulas or suppliers without warning on the outer box.",
      "Store allergen-containing ingredients in dedicated, tightly sealed containers on lower shelves below allergen-free ingredients so spills cannot drip downward.",
      "Clearly color-code and label all bulk bins, squeeze bottles, dressings, and prep containers with both the item name and any Big 9 allergens it contains.",
      "Be vigilant for hidden allergens in commercial sauces and bases: Worcestershire sauce (anchovies/fish), Caesar dressing (anchovies, eggs, dairy), pesto (tree nuts/pine nuts, dairy), mole sauce (peanuts/sesame), and imitation crab (fish, wheat, egg).",
      "Keep a current, verified allergen matrix or ingredient binder accessible to all managers, cooks, and servers on every shift—never guess from memory.",
      "Never remove an allergen-labeled ingredient from a bulk container and transfer it into an unlabeled container.",
    ],
  },
  {
    title: "Preventing Cross-Contact in Kitchen Prep, Cooking & Equipment",
    summary: "Cross-contact (allergen protein transfer) is distinct from cross-contamination (pathogen transfer) and cannot be fixed by heat or wiping.",
    points: [
      "Cross-contact occurs when an allergen protein transfers from one food, surface, utensil, or hand to an allergen-free food; standard sanitizer wipes kill bacteria but do NOT remove allergen proteins—full soap-and-water washing and rinsing is required.",
      "Never reuse shared fryer oil, flat-top grill zones, pasta water, toaster slots, or deli slicers that have touched an allergen when preparing an allergen-free meal.",
      "When an allergy order arrives: stop, wash hands thoroughly with soap and water for 20 seconds (hand sanitizer does not remove allergen proteins), and put on a fresh pair of single-use gloves.",
      "Use dedicated allergen-free (often purple-coded) cutting boards, knives, tongs, pans, and clean foil/parchment barriers on grills or sheet pans.",
      "Prepare allergen-free orders in a clean, isolated prep area away from flour dust, nut garnishes, or splattering sauces, and never scrape or pick an allergen off a finished plate (e.g., removing cheese or croutons)—remake the dish from scratch.",
      "If cross-contact is even suspected at any step, discard the food immediately and restart with fresh ingredients and clean equipment.",
      "Cover and label the finished allergen-free dish immediately so no crumbs or splashes can land on it at the pass.",
    ],
  },
  {
    title: "Front-of-House Communication, Delivery & Emergency Preparedness",
    summary: "Clear communication between guests, servers, and the kitchen prevents fatal misunderstandings.",
    points: [
      "Train servers to listen carefully when a guest mentions an allergy, ask clarifying questions, never guess about ingredients, and immediately notify the Person in Charge (PIC) and kitchen.",
      "Enter allergy orders clearly on POS tickets (e.g., \"ALLERGY: PEANUT — NO CROSS-CONTACT\") and verbally confirm the ticket with the expediter or lead cook.",
      "Deliver the allergen-free plate separately from other plates (carried by a manager or server with clean hands, never stacked under other dishes) and confirm the dish name with the guest.",
      "For takeout and third-party delivery orders, seal allergen-free items in separate, clearly labeled bags with tamper-evident stickers so they cannot mix with other items in transit.",
      "For buffet or self-service stations, provide separate serving utensils for every dish, label all items with allergens, and offer to plate a fresh portion directly from the kitchen for allergic guests.",
      "If a guest reports feeling an allergic reaction after eating, stay calm, never leave them alone, call 911 immediately, retrieve any available epinephrine auto-injector, and preserve the remaining food/packaging for medical review.",
    ],
  },
];

const OSHA_SAFETY_LESSONS: Lesson[] = [
  {
    title: "OSHA Rights, Responsibilities, General Duty Clause & Recordkeeping",
    summary: "OSHA establishes federal protections ensuring every worker has the right to a safe and healthful workplace.",
    points: [
      "Under the OSH Act of 1970 and the General Duty Clause (Section 5(a)(1)), employers must furnish a workplace free from recognized hazards that are causing or likely to cause death or serious physical harm.",
      "Workers have the right to receive safety training in a language they understand, request an OSHA inspection, review injury/illness logs (OSHA Form 300/300A), and report hazards without fear of retaliation.",
      "Under OSHA Section 11(c), employers are strictly prohibited from firing, demoting, cutting hours, or retaliating against any employee who reports a safety concern or injury in good faith.",
      "Employers must report any work-related fatality to OSHA within 8 hours, and any work-related inpatient hospitalization, amputation, or loss of an eye within 24 hours.",
      "Employees must follow workplace safety rules, wear required Personal Protective Equipment (PPE), use safety guards properly, and report unsafe conditions or near-misses to a supervisor immediately.",
      "Every workplace must display the official OSHA \"Job Safety and Health: It's the Law\" poster in a conspicuous location accessible to all employees.",
    ],
    knowledgeCheck: {
      prompt: "Within how many hours must an employer report a work-related fatality to OSHA?",
      options: [
        "Within 8 hours",
        "Within 24 hours",
        "Within 72 hours",
        "Within 7 calendar days",
      ],
      correctIndex: 0,
      explanation: "Employers must report a work-related fatality to OSHA within 8 hours, and inpatient hospitalizations, amputations, or eye losses within 24 hours.",
    },
  },
  {
    title: "Hazard Communication (29 CFR 1910.1200), GHS Labels & 16-Section SDS",
    summary: "Every worker has the Right to Know and Right to Understand the chemical hazards they work with on every shift.",
    points: [
      "OSHA's Hazard Communication Standard (29 CFR 1910.1200), aligned with the Globally Harmonized System (GHS), requires a written HazCom program, chemical inventory, container labeling, Safety Data Sheets (SDS), and employee training.",
      "Every shipped chemical label must include 6 elements: Product Identifier, Signal Word (\"Danger\" for severe hazards, \"Warning\" for less severe), Hazard Statement(s), GHS Pictogram(s), Precautionary Statement(s), and Supplier Identification.",
      "Recognize key GHS pictograms: Flame (flammables), Exclamation Mark (irritant/acute toxicity), Corrosion (skin burns/eye damage), Skull & Crossbones (fatal/toxic), Health Hazard (carcinogen/respiratory), and Gas Cylinder (pressurized gas).",
      "Every SDS follows a standardized 16-section format: Section 1 (Identification), Section 2 (Hazards), Section 4 (First-Aid Measures), Section 6 (Accidental Release/Spill), Section 7 (Handling/Storage), and Section 8 (Exposure Controls & PPE).",
      "SDSs must be readily accessible to all workers on every shift in their work area without barriers (unlocked binder or immediate digital access with backup).",
      "Secondary containers (such as spray bottles filled from bulk jugs) must be labeled with the product name and hazard warnings unless the chemical is used immediately by a single worker during one shift and never left unattended.",
      "Never transfer cleaning chemicals into empty water bottles, soda cups, or food containers.",
    ],
    knowledgeCheck: {
      prompt: "Which two Signal Words are used on GHS-compliant chemical labels?",
      options: [
        "\"Caution\" and \"Notice\"",
        "\"Danger\" (more severe) and \"Warning\" (less severe)",
        "\"Toxic\" and \"Safe\"",
        "\"High\" and \"Low\"",
      ],
      correctIndex: 1,
      explanation: "GHS labels use only \"Danger\" (for more severe hazards) and \"Warning\" (for less severe hazards).",
    },
  },
  {
    title: "Chemical Compatibility, PPE Selection & Eye/Respiratory Safety",
    summary: "Incompatible chemical mixing and missing PPE cause severe acute injuries in seconds.",
    points: [
      "Never mix sodium hypochlorite (bleach) with ammonia—this releases toxic chloramine gas; never mix bleach with acids (vinegar, toilet bowl/deliming cleaners)—this releases deadly chlorine gas.",
      "Follow the Hierarchy of Controls from most to least effective: Elimination → Substitution → Engineering Controls (ventilation) → Administrative Controls (training/rotation) → PPE (last line of defense).",
      "Employers must perform a PPE hazard assessment and provide required PPE—chemical-splash goggles, face shields, nitrile/neoprene gloves, aprons, or respirators—at no cost to employees.",
      "Safety glasses protect against flying debris, but chemical-splash goggles (indirectly vented, sealed around the eyes) are required when pouring or spraying corrosive liquids.",
      "Where eyes or body may be exposed to injurious corrosive materials (OSHA 29 CFR 1910.151(c)), an ANSI-compliant emergency eyewash/shower station must be unobstructed and reachable within 10 seconds (approx. 55 feet) and flushed weekly.",
      "Never wear tight-fitting respirators without medical clearance, fit-testing, and annual training under OSHA 29 CFR 1910.134.",
    ],
  },
  {
    title: "Lockout/Tagout (LOTO 29 CFR 1910.147) & Machine Guarding",
    summary: "Isolating hazardous energy prevents amputations, electrocutions, and crushing injuries during cleaning and servicing.",
    points: [
      "OSHA 29 CFR 1910.147 (Control of Hazardous Energy / Lockout-Tagout) protects workers from unexpected startup or release of stored energy (electrical, mechanical, hydraulic, pneumatic, chemical, thermal) during servicing or maintenance.",
      "Never reach into a jammed meat slicer, mixer, compactor, conveyor, or garbage disposal—even if the power switch is turned \"off\"—without following full LOTO or unplugging and maintaining exclusive control of the cord.",
      "The 6 steps of LOTO: 1) Prepare/notify affected employees, 2) Shut down equipment normally, 3) Isolate all energy sources, 4) Apply personal lock and tag, 5) Release/verify stored energy (bleed pressure, block gravity), 6) Try to start (test/verify zero energy state).",
      "A personal lock and tag may ONLY be removed by the exact employee who applied it; a tagout device alone without a lock does not provide physical restraint and requires extra training.",
      "Machine guarding (29 CFR 1910.212) must remain in place during normal operation to protect against pinch points, rotating shafts, nip points, and flying sparks—never bypass or tape back a safety interlock.",
      "Unplug portable equipment by pulling the plug body—never yank the cord—and remove any damaged tool with frayed insulation or missing ground prongs from service immediately.",
    ],
  },
  {
    title: "Walking-Working Surfaces, Ergonomics, Safe Lifting & Electrical Safety",
    summary: "Prevent slips, trips, falls, back injuries, and electrical shocks in everyday operations.",
    points: [
      "Slips, trips, and falls are a leading cause of workplace injuries (OSHA 29 CFR 1910 Subpart D): clean up water, grease, or food spills immediately, deploy wet-floor signs, and remove signs once floors are dry.",
      "Keep aisles, hallways, and emergency exit routes at least 28–36 inches clear of boxes, extension cords, hoses, and mop buckets at all times.",
      "Use an A-frame stepladder properly: inspect rungs/locks, place on level ground, maintain 3 points of contact, keep belt buckle between side rails, and never stand on the top cap or top step.",
      "Safe lifting mechanics: test the load weight first, stand close to the load with feet shoulder-width apart, bend at the knees/hips (keep back neutral), tighten core, lift smoothly with legs, and pivot your feet instead of twisting your spine.",
      "Use carts, dollies, or team lifts for bulky or heavy loads (typically >50 lbs), and store heaviest items between waist and shoulder height.",
      "Maintain at least 36 inches of clear working space in front of all electrical breaker panels, and never use daisy-chained power strips or damaged extension cords.",
    ],
  },
];

const FIRE_SAFETY_LESSONS: Lesson[] = [
  {
    title: "Fire Science (Fire Tetrahedron), Prevention & Housekeeping",
    summary: "Understanding how fires start and sustain themselves allows workplaces to eliminate ignition and fuel hazards proactively.",
    points: [
      "A fire requires four elements—the Fire Tetrahedron: Fuel (combustible material), Heat (ignition source), Oxygen (oxidizer), and an uninhibited Chemical Chain Reaction; removing any one element extinguishes the fire.",
      "Common workplace ignition sources include overloaded electrical outlets, frayed cords, space heaters near combustibles, grease buildup in kitchen exhaust hoods, and improper storage of oily rags.",
      "Maintain at least 18 inches (45 cm) of vertical clearance below all automatic fire sprinkler heads so spray patterns are never blocked by stacked boxes.",
      "Store flammable liquids (solvents, paints, alcohol-based fuels) in approved UL-listed flammable storage cabinets away from heat sources, and ground/bond containers when dispensing.",
      "Keep commercial kitchen exhaust hoods, baffles, and grease traps clean on a regular schedule; grease fires spread rapidly into ductwork if filters are neglected.",
      "Never prop open fire-rated stairwell or hallway doors with wedges—self-closing fire doors are engineered to block deadly smoke and toxic gases for 20 to 90 minutes.",
    ],
    knowledgeCheck: {
      prompt: "What is the minimum required vertical clearance below automatic fire sprinkler heads?",
      options: [
        "6 inches",
        "12 inches",
        "18 inches (45 cm)",
        "36 inches",
      ],
      correctIndex: 2,
      explanation: "Maintain at least 18 inches (45 cm) of clearance below sprinkler deflectors so spray patterns are not obstructed.",
    },
  },
  {
    title: "Fire Classes (A, B, C, D, K) & Extinguisher Selection (NFPA 10)",
    summary: "Using the wrong extinguisher class can spread burning grease, cause violent reactions, or electrocute the operator.",
    points: [
      "Class A (Green Triangle): Ordinary combustibles such as wood, paper, cardboard, cloth, rubber, and most plastics—extinguished by cooling with water or ABC dry chemical.",
      "Class B (Red Square): Flammable liquids and gases such as gasoline, oil, grease, paint thinners, and propane—extinguished by smothering or interrupting the chemical reaction (never use a water stream, which spreads burning liquid).",
      "Class C (Blue Circle): Energized electrical equipment such as breaker panels, servers, appliances, and wiring—requires a non-conductive agent (CO2 or ABC dry chemical); once de-energized, it becomes a Class A/B fire.",
      "Class D (Yellow Star): Combustible metals such as magnesium, titanium, potassium, and sodium—requires specialized dry-powder extinguishing agents (water can cause explosive hydrogen release).",
      "Class K (Black Hexagon): Commercial kitchen cooking oils, animal fats, and vegetable oils—requires a wet-chemical extinguisher (potassium acetate/carbonate) that creates a cooling foam blanket via saponification.",
      "Per OSHA 29 CFR 1910.157 and NFPA 10, most general workplaces stock ABC multipurpose dry-chemical extinguishers, while commercial kitchens must also mount a Class K extinguisher within 30 feet of cooking appliances (and use the K-class only after the hood suppression system is activated if needed).",
    ],
    knowledgeCheck: {
      prompt: "Which fire extinguisher class is specifically designed for commercial deep-fat fryer and cooking oil fires?",
      options: [
        "Class A (Water)",
        "Class D (Dry Powder)",
        "Class K (Wet Chemical)",
        "Class C only",
      ],
      correctIndex: 2,
      explanation: "Class K wet-chemical extinguishers saponify burning cooking oils and fats to form a cooling foam blanket.",
    },
  },
  {
    title: "Extinguisher Inspection, Maintenance & PASS Technique (OSHA 29 CFR 1910.157)",
    summary: "Portable extinguishers must be unobstructed, inspected monthly, and operated correctly using PASS.",
    points: [
      "OSHA 29 CFR 1910.157 requires portable fire extinguishers to be mounted, located within maximum travel distances (75 ft for Class A, 50 ft for Class B, 30 ft for Class K), and kept completely unobstructed.",
      "Perform a quick visual inspection monthly: verify the extinguisher is in its designated spot, unobstructed, pressure gauge needle is in the green operable zone, tamper seal and pull pin are intact, and no physical damage or corrosion exists.",
      "Every extinguisher must undergo an annual maintenance inspection by a certified technician (tagged with date) and periodic hydrostatic pressure testing (every 5 or 12 years depending on type).",
      "Use the PASS technique when operating a portable extinguisher: P – Pull the pin (breaking the plastic tamper seal), A – Aim the nozzle low at the base of the fire (standing 6–8 feet back), S – Squeeze the lever slowly and evenly, S – Sweep from side to side across the base of the flames.",
      "Aiming at the top of the flames wastes extinguishing agent; always target the fuel at the base and advance slowly only as the fire recedes.",
      "Never turn your back on an extinguished fire—watch for re-ignition, and report any discharged or partially used extinguisher immediately for recharging.",
    ],
  },
  {
    title: "RACE Protocol, Decision to Fight vs. Evacuate & Smoke Hazards",
    summary: "Life safety always takes absolute priority over property protection.",
    points: [
      "Follow the RACE protocol upon discovering a fire: R – Rescue anyone in immediate danger (without endangering yourself), A – Alarm (activate the nearest manual pull station and call 911), C – Contain (close doors and windows behind you to slow smoke and fire spread), E – Extinguish (only if safe) or Evacuate.",
      "Most fire fatalities are caused by smoke inhalation (carbon monoxide, hydrogen cyanide, superheated gases) rather than flames; smoke rises and reduces visibility to zero within seconds.",
      "Only attempt to fight a fire if ALL of the following are true: 1) The fire is small and contained (wastebasket-sized), 2) You have been trained and have the correct extinguisher class, 3) Your back is to a clear, unobstructed exit, and 4) The room is not filling with smoke.",
      "If any condition is not met—or if the fire does not go out with one extinguisher—evacuate immediately and close the door behind you.",
      "Before opening a closed door during a fire, feel the door and doorknob with the back of your hand; if hot, do NOT open it—use an alternate exit or seal cracks with wet towels and signal from a window.",
      "If trapped in smoke, drop low to the floor where air is cooler and cleaner, cover your nose and mouth, and crawl toward the nearest illuminated exit sign.",
    ],
  },
  {
    title: "Emergency Action Plans (29 CFR 1910.38), Evacuation & Accountability",
    summary: "Pre-planned evacuation routes and headcount procedures ensure everyone exits safely and emergency responders have accurate information.",
    points: [
      "OSHA 29 CFR 1910.38 requires an Emergency Action Plan (EAP) detailing alarm systems, evacuation routes, exit assignments, procedures for employees who remain to shut down critical operations, and headcount/accountability.",
      "Know at least two distinct exit routes from your primary workstation and keep all exit doors unlocked from the inside, free of chains, and clearly lit by exit signs.",
      "Never use elevators during a fire emergency—power may fail, shafts act as chimneys for smoke, and firefighters need elevator access.",
      "Proceed directly to your designated outdoor Assembly Point (far enough away to be clear of fire apparatus and falling debris, typically ≥50–100 feet from the building).",
      "Floor wardens or supervisors must conduct an immediate headcount/roll call at the Assembly Point and notify the Fire Incident Commander if anyone is missing or requires rescue.",
      "Assist colleagues with mobility, visual, or hearing disabilities using pre-assigned buddy systems or designated Areas of Refuge, and never re-enter the building until the Fire Department or Incident Commander gives the official \"All Clear.\"",
    ],
  },
];

const HARASSMENT_LESSONS: Lesson[] = [
  {
    title: "Legal Foundations, Protected Characteristics & Scope (Title VII, ADEA, ADA, PWFA)",
    summary: "Federal civil rights laws prohibit workplace discrimination, harassment, and retaliation across all terms and conditions of employment.",
    points: [
      "Title VII of the Civil Rights Act of 1964, enforced by the EEOC, prohibits harassment and discrimination based on race, color, religion, sex (including pregnancy, sexual orientation, and gender identity), and national origin.",
      "Additional federal protections include the Age Discrimination in Employment Act (ADEA, protecting workers age 40 and older), the Americans with Disabilities Act (ADA), the Genetic Information Nondiscrimination Act (GINA), and the Pregnant Workers Fairness Act (PWFA).",
      "Many state and local laws protect additional characteristics (such as marital status, military/veteran status, or hair texture/style) and cover smaller employers.",
      "Unlawful harassment can occur between any individuals regardless of gender, and the victim does not have to be the person directly targeted—anyone affected by offensive conduct in the work environment may have a claim.",
      "Harassment can be perpetrated by supervisors, managers, coworkers, subordinates, or third parties such as customers, vendors, delivery drivers, or contractors.",
      "Work-related conduct is covered even outside the physical workplace: off-site conferences, company parties, business travel, text messages, Slack/Teams channels, emails, and social media interactions affecting the workplace.",
    ],
    knowledgeCheck: {
      prompt: "Does federal workplace harassment law cover conduct by customers, vendors, or off-site work events?",
      options: [
        "No—only conduct inside the physical office between coworkers counts",
        "Yes—harassment by third parties and work-related off-site or digital conduct is covered",
        "Only if it happens during 9-to-5 business hours",
        "Only if both people are managers",
      ],
      correctIndex: 1,
      explanation: "Employers are responsible for addressing harassment by supervisors, coworkers, and third parties (customers/vendors), including off-site and digital work communications.",
    },
  },
  {
    title: "Quid Pro Quo vs. Hostile Work Environment & Digital Conduct",
    summary: "Recognize the two legal forms of unlawful harassment and how courts evaluate severity and pervasiveness.",
    points: [
      "Quid Pro Quo (\"this for that\") harassment occurs when a supervisor or person with authority conditions a tangible employment action (hiring, promotion, raise, schedule, continued employment) on submitting to or rejecting unwelcome sexual or protected-class conduct.",
      "A single instance of Quid Pro Quo harassment is unlawful, and the employer is strictly liable when a tangible employment action results.",
      "Hostile Work Environment harassment occurs when unwelcome conduct based on a protected characteristic is either severe (even a single extreme incident, such as physical assault or a racial slur) OR pervasive (repeated jokes, slurs, gestures, or images) enough to create an intimidating, hostile, or abusive work environment.",
      "Courts apply both a subjective standard (did the victim find it offensive?) and an objective \"reasonable person\" standard (would a reasonable person in the victim's position find it hostile or abusive?).",
      "Sexual harassment is not limited to sexual desire; it includes unwelcome advances, lewd comments, unwanted touching, displaying explicit media, and gender-based hostility or stereotyping.",
      "Digital harassment—such as sending inappropriate memes in group chats, making derogatory comments on video calls, or cyberstalking coworkers—carries the exact same legal consequences as in-person conduct.",
    ],
    knowledgeCheck: {
      prompt: "What distinguishes Quid Pro Quo harassment from Hostile Work Environment harassment?",
      options: [
        "Quid Pro Quo only happens over email",
        "Quid Pro Quo ties a tangible job benefit or penalty to submitting to or rejecting unwelcome conduct by someone with authority",
        "Hostile Work Environment requires physical violence",
        "There is no difference",
      ],
      correctIndex: 1,
      explanation: "Quid Pro Quo occurs when a supervisor conditions a tangible employment action (hire, raise, promotion, schedule) on unwelcome conduct.",
    },
  },
  {
    title: "Abusive Conduct, Microaggressions & Respectful Workplace Culture",
    summary: "Preventing everyday disrespect stops minor boundary-crossing from escalating into unlawful hostile environments.",
    points: [
      "Respectful workplace policies prohibit not only illegal harassment, but also bullying, intimidation, yelling, public humiliation, and abusive conduct even when not tied to a protected class.",
      "Microaggressions are subtle, often unintentional comments or behaviors that communicate bias or exclusion toward marginalized groups (e.g., questioning competence based on age or accent, or making assumptions about family roles).",
      "Intent does not erase impact: saying \"I was just joking\" or \"everyone here talks like that\" is never a valid defense for unwelcome conduct.",
      "Respect personal boundaries, preferred names and pronouns, cultural/religious observances, and physical space; if someone asks you to stop a behavior, stop immediately without argument.",
      "Managers and leads set the tone: tolerating \"harmless\" teasing or failing to address off-color remarks signals that disrespect is acceptable.",
      "Maintain professional boundaries in mentoring, feedback, and scheduling so all team members have equal access to opportunities and fair treatment.",
    ],
  },
  {
    title: "Bystander Intervention (The 4 D's) & De-Escalation",
    summary: "Active bystanders disrupt harmful behavior early and support affected colleagues safely.",
    points: [
      "Bystander Intervention empowers witnesses to act safely using the 4 D's: Direct, Distract, Delegate, and Delay.",
      "Direct: if it is safe to do so, calmly and clearly name the behavior without escalating (e.g., \"That comment isn't appropriate for our team—let's keep it professional\").",
      "Distract: interrupt the situation indirectly to give the targeted person an exit (e.g., ask a work question, drop a folder, or ask the targeted colleague to help you in another room).",
      "Delegate: when you do not feel safe intervening directly—or when a supervisor or customer is involved—immediately notify a manager, HR, or security.",
      "Delay: check in privately with the affected person afterward to offer support, validate what you witnessed, and share reporting options.",
      "Document what you witnessed objectively (dates, times, exact quotes, witnesses) while details are fresh, as bystander corroboration is vital in investigations.",
    ],
  },
  {
    title: "Reporting Procedures, Supervisor Duties, Investigations & Anti-Retaliation",
    summary: "Prompt, objective escalation and strict protection against retaliation preserve workplace trust and legal compliance.",
    points: [
      "Employees may report harassment through multiple channels—any supervisor, Human Resources, ethics hotline, or leadership—and never have to report solely to the person causing the issue.",
      "Supervisors and managers have a legal duty to act: if you witness harassment or receive a complaint, you must document the facts objectively and escalate to HR immediately, even if the employee asks you \"not to say anything.\"",
      "Never promise absolute secrecy; instead, assure the reporter that information will be kept confidential to the fullest extent possible and shared strictly on a need-to-know basis to investigate and stop the behavior.",
      "Employers must conduct a prompt, thorough, and impartial investigation—interviewing the complainant, the respondent, and witnesses, and reviewing messages or camera footage—followed by appropriate corrective action.",
      "Retaliation is strictly illegal under federal and state law: punishing anyone for reporting harassment in good faith, acting as a witness, or participating in an investigation is prohibited, even if the underlying harassment claim is not ultimately substantiated.",
      "Examples of prohibited retaliation include termination, demotion, undesirable shift changes, exclusion from meetings/training, sudden negative performance reviews, or social ostracism.",
      "Managers must monitor the workplace after an investigation concludes to ensure the harassment has stopped and no retaliation occurs.",
    ],
  },
];

const CPR_QUESTIONS: Question[] = [
  { id: "q1", prompt: "Per ILCOR/AHA guidelines, what is the recommended chest compression rate for adult, child, and infant CPR?", options: ["60 to 80 per minute", "80 to 100 per minute", "100 to 120 per minute", "140 to 160 per minute"], correctIndex: 2, explanation: "ILCOR/AHA high-quality CPR requires 100–120 compressions per minute across all age groups." },
  { id: "q2", prompt: "What is the exact recommended chest compression depth for an adult?", options: ["1.0 to 1.5 inches (2.5 to 3.8 cm)", "2.0 to 2.4 inches (5 to 6 cm)", "3.0 to 3.5 inches (7.5 to 9 cm)", "Depth does not matter"], correctIndex: 1, explanation: "ILCOR/AHA guidelines specify 2.0 to 2.4 inches (5 to 6 cm) for adult chest compressions." },
  { id: "q3", prompt: "What is the recommended chest compression depth for an infant (<1 year)?", options: ["0.5 inch (1.3 cm)", "About 1.5 inches (4 cm, or 1/3 AP chest diameter)", "2.5 inches (6.4 cm)", "3.0 inches (7.5 cm)"], correctIndex: 1, explanation: "Infant chest compressions should be approximately 1.5 inches (4 cm), or one-third the anteroposterior chest diameter." },
  { id: "q4", prompt: "What is the standard compression-to-breath ratio for single-rescuer CPR across all ages?", options: ["15:2", "30:2", "5:1", "50:5"], correctIndex: 1, explanation: "Single-rescuer CPR uses 30 compressions followed by 2 rescue breaths for adults, children, and infants." },
  { id: "q5", prompt: "What should you do if an unresponsive person makes occasional gasping sounds (agonal breaths)?", options: ["Put them in the recovery position and wait", "Give them water", "Treat it as cardiac arrest, call 911, and start CPR immediately", "Wait 5 minutes to see if breathing improves"], correctIndex: 2, explanation: "Agonal gasps are not normal breathing; treat them as cardiac arrest and begin CPR immediately." },
  { id: "q6", prompt: "How long should you check an unresponsive victim for normal breathing?", options: ["At least 30 seconds", "No more than 10 seconds", "60 seconds", "Do not check breathing at all"], correctIndex: 1, explanation: "Scan for normal breathing for at least 5 seconds and no more than 10 seconds to avoid delaying compressions." },
  { id: "q7", prompt: "Why is full chest recoil critical between every compression?", options: ["It lets the rescuer rest", "It allows the heart to refill with blood", "It prevents rib movement", "It replaces rescue breaths"], correctIndex: 1, explanation: "Full chest recoil creates negative intrathoracic pressure that draws venous blood back into the heart." },
  { id: "q8", prompt: "What is the target chest compression fraction (CCF) and maximum allowed compression pause per ILCOR/AHA?", options: [">50% CCF and <20 s pauses", ">80% CCF and <10 s pauses", ">60% CCF and <15 s pauses", "100% CCF with no AED use"], correctIndex: 1, explanation: "High-quality CPR targets >80% chest compression fraction with all pauses kept under 10 seconds." },
  { id: "q9", prompt: "When delivering rescue breaths with a pocket mask, how long should each breath take?", options: ["Over 1 second, just until visible chest rise", "Over 5 seconds at maximum lung pressure", "0.2 seconds as forcefully as possible", "10 seconds per breath"], correctIndex: 0, explanation: "Deliver each breath over 1 second and stop as soon as you see the chest rise to avoid gastric inflation." },
  { id: "q10", prompt: "Where should adult AED pads be placed on the victim's chest?", options: ["Both pads side-by-side on the center sternum", "Upper-right chest below the collarbone, and lower-left ribcage below the armpit", "Lower abdomen and upper back", "Directly over an implanted pacemaker"], correctIndex: 1, explanation: "Standard adult anterior-lateral placement is upper-right chest below the collarbone and lower-left ribcage below the armpit." },
  { id: "q11", prompt: "When should you use pediatric AED pads or a pediatric attenuator key?", options: ["Only for newborns", "For children under 8 years old or weighing less than 55 lbs (25 kg)", "For all teenagers under 18", "Never—adult pads are identical"], correctIndex: 1, explanation: "Pediatric pads/attenuator are recommended for children under 8 years or 55 lbs (25 kg)." },
  { id: "q12", prompt: "What should you do immediately after an AED delivers a shock (or announces 'No shock advised')?", options: ["Wait 2 minutes before touching the victim", "Check a carotid pulse for 30 seconds", "Immediately resume chest compressions", "Remove the AED pads"], correctIndex: 2, explanation: "Immediately resume chest compressions after a shock or 'No shock advised' prompt with minimal pause (<10 s)." },
  { id: "q13", prompt: "If an adult has an implanted pacemaker bulge on the upper-right chest, how should you apply the AED pad?", options: ["Place the pad directly on top of the pacemaker", "Place the pad at least 1 inch away from the implanted device", "Do not use the AED at all", "Cut the pad in half"], correctIndex: 1, explanation: "Place AED pads at least 1 inch away from any implanted pacemaker or ICD bulge." },
];

const FIRST_AID_QUESTIONS: Question[] = [
  { id: "fa1", prompt: "What is the very first step when approaching any emergency scene?", options: ["Move the victim immediately", "Check that the scene is safe", "Give the victim water", "Remove all bandages"], correctIndex: 1, explanation: "Always verify scene safety before approaching a victim." },
  { id: "fa2", prompt: "Per OSHA 29 CFR 1910.151, what must workplaces without near-proximity medical facilities maintain?", options: ["An on-site ambulance", "Trained first-aid providers and readily accessible first-aid supplies", "A full surgical suite", "Only a fire extinguisher"], correctIndex: 1, explanation: "OSHA 29 CFR 1910.151 requires trained first-aid providers and adequate, accessible supplies when medical facilities are not in near proximity." },
  { id: "fa3", prompt: "How should you control severe external bleeding when the first gauze dressing soaks through?", options: ["Remove the soaked gauze and start over", "Add new sterile dressings directly on top and maintain firm pressure", "Rinse the wound with hot water", "Elevate only without pressure"], correctIndex: 1, explanation: "Never remove the original dressing; add fresh dressings on top and maintain firm, continuous direct pressure." },
  { id: "fa4", prompt: "Where should a commercial tourniquet be placed for life-threatening limb bleeding?", options: ["Directly over the nearest joint", "2 to 3 inches above (proximal to) the wound, never over a joint", "Below the wound toward the fingers/toes", "Around the neck"], correctIndex: 1, explanation: "Apply a tourniquet 2–3 inches above the wound (never over a joint), tighten until bleeding stops, and record the exact time." },
  { id: "fa5", prompt: "How should you care for a thermal burn immediately?", options: ["Apply butter or oil", "Pop blisters", "Cool under cool (not ice-cold) running water for 10–20 minutes", "Pack directly with ice"], correctIndex: 2, explanation: "Cool running water for 10–20 minutes dissipates heat safely without causing ice-burn tissue damage." },
  { id: "fa6", prompt: "What should you do first for a dry chemical burn (such as powdered lime) before flushing with water?", options: ["Apply ointment", "Brush off the dry powder with a gloved hand before flushing for 15–20 minutes", "Cover with plastic wrap", "Wait 1 hour"], correctIndex: 1, explanation: "Brush off dry chemical powders with a gloved hand first so water does not activate a larger chemical reaction, then flush for 15–20 minutes." },
  { id: "fa7", prompt: "What does 'FAST' stand for when assessing a suspected stroke?", options: ["Fever, Arm pain, Swelling, Temp", "Face drooping, Arm weakness, Speech difficulty, Time to call 911", "Fainting, Airway, Shock, Trauma", "Fast pulse, Alertness, Skin, Breathing"], correctIndex: 1, explanation: "FAST = Face drooping, Arm weakness, Speech difficulty, Time to call 911 (and note last known well time)." },
  { id: "fa8", prompt: "Where should an epinephrine auto-injector be administered during anaphylaxis?", options: ["Upper arm", "Outer mid-thigh", "Abdomen", "Lower calf"], correctIndex: 1, explanation: "Inject epinephrine into the outer mid-thigh (through clothing if necessary) and call 911." },
  { id: "fa9", prompt: "What should you do while someone is having an active tonic-clonic seizure?", options: ["Hold their arms down", "Place a spoon or wallet in their mouth", "Protect their head, clear hard objects, time the seizure, and never put anything in their mouth", "Give them water"], correctIndex: 2, explanation: "Protect the head, clear nearby hazards, time the seizure, and never restrain or put anything in the mouth." },
  { id: "fa10", prompt: "If a conscious adult is choking and cannot speak or cough forcefully, what should you do?", options: ["Give them water", "Alternate 5 back blows and 5 abdominal thrusts until clear or unresponsive", "Lay them flat and wait", "Perform a blind finger sweep"], correctIndex: 1, explanation: "Deliver 5 firm back blows and 5 abdominal thrusts (chest thrusts if pregnant or obese)." },
  { id: "fa11", prompt: "How should you care for a person showing signs of heat stroke (confusion, hot skin, high temp)?", options: ["Give them hot tea", "Call 911 and cool rapidly with cold-water immersion or ice packs at neck, armpits, and groin", "Wrap them in heavy blankets", "Have them walk around"], correctIndex: 1, explanation: "Heat stroke is a medical emergency; call 911 and cool the body rapidly." },
  { id: "fa12", prompt: "When should you move an injured victim before EMS arrives?", options: ["Whenever they ask for a chair", "Only if they are in immediate life-threatening danger (e.g., fire or traffic)", "Always move them to carpet", "To check their back"], correctIndex: 1, explanation: "Do not move an injured person unless they face immediate life-threatening danger." },
  { id: "fa13", prompt: "How should you flush a chemical splash in the eye?", options: ["Flush from the outer corner inward for 30 seconds", "Flush continuously with lukewarm water from the inner corner outward for at least 15–20 minutes", "Apply eye drops and close the eye", "Rub the eye with a dry towel"], correctIndex: 1, explanation: "Flush from the inner corner outward for at least 15–20 minutes so the chemical does not wash into the other eye." },
];

const BBP_QUESTIONS: Question[] = [
  { id: "bbp1", prompt: "Which three viruses are the primary bloodborne pathogens of concern under OSHA 29 CFR 1910.1030?", options: ["Influenza, Rhinovirus, Norovirus", "Hepatitis B (HBV), Hepatitis C (HCV), and HIV", "Strep, Staph, and Tetanus", "Measles, Mumps, Rubella"], correctIndex: 1, explanation: "HBV, HCV, and HIV are the three primary bloodborne pathogens." },
  { id: "bbp2", prompt: "Under OSHA 29 CFR 1910.1030, within how many working days of initial assignment must an employer offer the free Hepatitis B vaccine?", options: ["Within 10 working days", "Within 30 calendar days", "Within 90 days", "Only after an exposure"], correctIndex: 0, explanation: "Employers must offer the free HBV vaccination series within 10 working days of initial assignment." },
  { id: "bbp3", prompt: "How long can Hepatitis B Virus (HBV) survive on dry environmental surfaces at room temperature?", options: ["Less than 1 hour", "Up to 24 hours", "At least 7 days", "Only 15 minutes"], correctIndex: 2, explanation: "HBV remains infectious on dry surfaces at room temperature for at least 7 days." },
  { id: "bbp4", prompt: "How often must an employer review and update its written Exposure Control Plan (ECP)?", options: ["Every 5 years", "At least annually", "Only after an OSHA citation", "Every 10 years"], correctIndex: 1, explanation: "The Exposure Control Plan must be reviewed and updated at least annually." },
  { id: "bbp5", prompt: "What does 'Universal Precautions' require?", options: ["Only wearing gloves when a patient looks sick", "Treating all human blood and OPIM as if known to be infectious", "Testing every customer before providing first aid", "Wearing gloves only for arterial bleeding"], correctIndex: 1, explanation: "Universal Precautions treats all human blood and OPIM as potentially infectious regardless of source." },
  { id: "bbp6", prompt: "What should you do with a used, contaminated needle?", options: ["Recap it with two hands", "Bend or break it before tossing", "Place it immediately in a labeled, puncture-resistant, leak-proof sharps container", "Throw it in regular office trash"], correctIndex: 2, explanation: "Never recap, bend, or shear contaminated needles; dispose of them immediately in an approved sharps container." },
  { id: "bbp7", prompt: "How should you pick up broken glass that is contaminated with blood?", options: ["With gloved hands", "With mechanical means such as a brush and dustpan, tongs, or forceps", "With bare hands and then wash", "With a wet paper towel"], correctIndex: 1, explanation: "Never pick up contaminated broken glass by hand; always use mechanical tools." },
  { id: "bbp8", prompt: "When removing contaminated PPE, which item should be removed FIRST?", options: ["Face shield", "Gown", "Gloves (inside-out)", "Mask"], correctIndex: 2, explanation: "Remove contaminated gloves first (inside-out) to avoid transferring blood to your face or clean skin." },
  { id: "bbp9", prompt: "Which disinfectant is required for cleaning blood spills under OSHA 29 CFR 1910.1030?", options: ["Plain tap water", "Fresh 1:10 household bleach-to-water solution or EPA-registered tuberculocidal disinfectant", "Glass cleaner", "Hand lotion"], correctIndex: 1, explanation: "A fresh 1:10 bleach solution or EPA-registered tuberculocidal disinfectant with proper wet contact time is required." },
  { id: "bbp10", prompt: "If blood splashes into your eyes, what is the immediate first step?", options: ["Wipe with a dry paper towel", "Flush eyes with clean water or saline for at least 15 minutes and report the exposure", "Wait until shift end", "Use contact lens solution"], correctIndex: 1, explanation: "Irrigate eyes immediately for at least 15 minutes and report for confidential post-exposure medical evaluation." },
  { id: "bbp11", prompt: "Ideally, within what timeframe should HIV Post-Exposure Prophylaxis (PEP) be evaluated and started if indicated?", options: ["Within 2 hours (and no later than 72 hours)", "Within 14 days", "Within 30 days", "Only after 6 months"], correctIndex: 0, explanation: "Urgent evaluation for HIV PEP should occur as soon as possible, ideally within 2 hours (and no later than 72 hours)." },
  { id: "bbp12", prompt: "How long must employers retain confidential employee medical records (such as HBV vaccination and exposure records)?", options: ["1 year", "3 years", "Duration of employment plus 30 years", "6 months"], correctIndex: 2, explanation: "OSHA requires confidential medical records to be kept for the duration of employment plus 30 years." },
];

const BLS_EXTRA_QUESTIONS: Question[] = [
  { id: "bls1", prompt: "In 2-rescuer pediatric/infant CPR (without an advanced airway), what is the compression-to-ventilation ratio?", options: ["30:2", "15:2", "10:1", "5:2"], correctIndex: 1, explanation: "Two-rescuer child and infant CPR uses a 15:2 compression-to-ventilation ratio." },
  { id: "bls2", prompt: "Where do you palpate the central pulse on an unresponsive infant?", options: ["Radial artery (wrist)", "Carotid artery (neck)", "Brachial artery (inner upper arm)", "Dorsalis pedis"], correctIndex: 2, explanation: "Check the brachial pulse on the inner upper arm (or femoral pulse) in infants for 5–10 seconds." },
  { id: "bls3", prompt: "In an infant or child with a definite pulse but <60 bpm and signs of poor perfusion despite oxygenation, what should you do?", options: ["Wait until the pulse reaches 0", "Initiate chest compressions immediately", "Give 1 breath per minute", "Place in recovery position"], correctIndex: 1, explanation: "Pediatric bradycardia (<60 bpm) with poor perfusion despite adequate ventilation requires immediate chest compressions." },
  { id: "bls4", prompt: "For an adult in respiratory arrest (definite pulse, no normal breathing), what is the rescue breathing rate?", options: ["1 breath every 6 seconds (10 breaths/min)", "1 breath every 2 seconds (30 breaths/min)", "1 breath every 15 seconds", "2 breaths every 30 compressions"], correctIndex: 0, explanation: "Adult rescue breathing is 1 breath every 6 seconds (10 breaths/min), rechecking the pulse every 2 minutes." },
  { id: "bls5", prompt: "Once an advanced airway is placed during 2-rescuer CPR, how should compressions and breaths be delivered?", options: ["Pause compressions every 30 beats for 2 breaths", "Continuous compressions (100–120/min) with 1 breath every 6 seconds (10 breaths/min)", "Continuous compressions with 30 breaths/min", "Stop compressions completely"], correctIndex: 1, explanation: "With an advanced airway, deliver continuous compressions at 100–120/min and 1 breath every 6 seconds without pausing." },
  { id: "bls6", prompt: "How often should compressors rotate to prevent fatigue, and how long should the switch take?", options: ["Every 10 minutes; under 30 seconds", "Every 2 minutes (5 cycles); under 5 seconds", "Every 5 minutes; under 15 seconds", "Only when the AED arrives"], correctIndex: 1, explanation: "Rotate compressors every 2 minutes (or during AED analysis) in under 5 seconds." },
  { id: "bls7", prompt: "How do you relieve severe choking in a responsive infant (<1 year)?", options: ["Abdominal thrusts", "5 back slaps followed by 5 chest thrusts", "Blind mouth sweep", "Compressions at 60/min"], correctIndex: 1, explanation: "Alternate 5 firm back slaps and 5 chest thrusts for a responsive choking infant." },
  { id: "bls8", prompt: "When resuscitating a visibly pregnant patient (~20+ weeks), what special maneuver improves venous return?", options: ["Elevating both legs to 90 degrees", "Continuous manual left uterine displacement (LUD)", "Right lateral tilt to 60 degrees", "Avoiding AED shocks"], correctIndex: 1, explanation: "Continuous manual left uterine displacement relieves aortocaval compression without compromising chest compression quality." },
];

const FOOD_QUESTIONS: Question[] = [
  { id: "fd1", prompt: "What is the FDA Food Code Temperature Danger Zone for TCS foods?", options: ["0°F to 32°F", "41°F to 135°F (5°C to 57°C)", "140°F to 165°F", "50°F to 90°F"], correctIndex: 1, explanation: "The FDA Food Code Temperature Danger Zone is 41°F to 135°F (5°C to 57°C)." },
  { id: "fd2", prompt: "What is the maximum cumulative time TCS food may remain in the Temperature Danger Zone before it must be discarded?", options: ["1 hour", "2 hours", "4 cumulative hours", "8 hours"], correctIndex: 2, explanation: "TCS food left in the danger zone for more than 4 cumulative hours must be discarded." },
  { id: "fd3", prompt: "What are the FDA Food Code minimum internal cooking temperatures for poultry vs. ground beef?", options: ["145°F for both", "165°F for poultry; 155°F (17 sec) for ground beef", "155°F for poultry; 135°F for ground beef", "135°F for both"], correctIndex: 1, explanation: "Poultry requires 165°F; ground/injected meats require 155°F for 17 sec; whole steaks/seafood require 145°F for 15 sec." },
  { id: "fd4", prompt: "What is the minimum internal cooking temperature for whole fish/seafood, steaks, and pork chops?", options: ["135°F for 15 sec", "145°F for 15 sec", "155°F for 17 sec", "165°F for 15 sec"], correctIndex: 1, explanation: "Whole seafood, steaks, pork chops, and immediate-service shell eggs require 145°F (63°C) for 15 seconds." },
  { id: "fd5", prompt: "In a walk-in cooler, where must raw chicken/poultry be stored?", options: ["On the top shelf above salad", "On the bottom shelf below all other foods", "Next to ice", "Anywhere wrapped in foil"], correctIndex: 1, explanation: "Poultry requires the highest cook temp (165°F) and must be stored on the bottom shelf." },
  { id: "fd6", prompt: "How long should the entire handwashing process take, and where must it be performed?", options: ["5 seconds in the prep sink", "At least 20 seconds total at a dedicated handwashing sink", "10 seconds in the 3-compartment sink", "2 minutes with sanitizer only"], correctIndex: 1, explanation: "Wash hands for at least 20 seconds total at a dedicated handwashing sink using warm water and soap." },
  { id: "fd7", prompt: "What is the required chlorine sanitizer concentration in a three-compartment sink?", options: ["10–20 ppm", "50–100 ppm", "200–400 ppm", "1,000 ppm"], correctIndex: 1, explanation: "FDA Food Code specifies 50–100 ppm chlorine sanitizer (followed by air drying)." },
  { id: "fd8", prompt: "In two-stage cooling, hot TCS food must cool from 135°F to 70°F within how many hours, and to 41°F within how many total hours?", options: ["2 hours to 70°F; 6 hours total (2h + 4h)", "4 hours to 70°F; 8 hours total", "1 hour to 70°F; 12 hours total", "6 hours to 70°F; 10 hours total"], correctIndex: 0, explanation: "Cool from 135°F to 70°F within 2 hours, then from 70°F to 41°F within an additional 4 hours (6 hours total)." },
  { id: "fd9", prompt: "To what temperature must previously cooked and cooled TCS leftovers be reheated for hot holding within 2 hours?", options: ["135°F", "145°F", "155°F", "165°F for 15 seconds"], correctIndex: 3, explanation: "Reheated TCS leftovers for hot holding must reach 165°F (74°C) for 15 seconds within 2 hours." },
  { id: "fd10", prompt: "Which symptom requires immediate reporting to the Person in Charge and exclusion from food handling?", options: ["Mild headache", "Vomiting, diarrhea, or jaundice", "Sore knee", "Dry skin"], correctIndex: 1, explanation: "Vomiting, diarrhea, and jaundice must be reported immediately and require exclusion." },
  { id: "fd11", prompt: "At what temperature should a probe thermometer read in a 50/50 crushed-ice water bath during ice-point calibration?", options: ["0°F", "32°F (0°C)", "41°F", "70°F"], correctIndex: 1, explanation: "Ice-point calibration is 32°F (0°C)." },
  { id: "fd12", prompt: "Which of the following is an APPROVED method for thawing frozen raw chicken?", options: ["On the prep counter overnight", "Under cold running water at ≤70°F (or in a refrigerator at ≤41°F)", "In a bucket of warm standing water", "Under a heat lamp"], correctIndex: 1, explanation: "Thaw safely in a cooler at ≤41°F, under cold running water at ≤70°F, in a microwave followed by immediate cooking, or during cooking." },
];

const MANAGER_EXTRA_QUESTIONS: Question[] = [
  { id: "fm1", prompt: "How many principles make up a HACCP food safety plan?", options: ["3", "5", "7", "12"], correctIndex: 2, explanation: "HACCP is built on 7 core principles from hazard analysis to recordkeeping." },
  { id: "fm2", prompt: "Which 5 risk factors does Active Managerial Control (AMC) specifically target?", options: ["Labor cost, rent, menu design, lighting, parking", "Improper holding temps, inadequate cooking, contaminated equipment, unsafe sources, poor personal hygiene", "Portion size, plating, tipping, uniforms, music", "Only pest control and ice machines"], correctIndex: 1, explanation: "AMC focuses on controlling the 5 CDC risk factors for foodborne illness." },
  { id: "fm3", prompt: "When receiving a delivery of cold TCS food (such as raw fish or cut melons), what is the maximum acceptable temperature?", options: ["32°F", "41°F", "50°F", "60°F"], correctIndex: 1, explanation: "Cold TCS foods must be received at 41°F or lower." },
  { id: "fm4", prompt: "How long must shellstock (raw oyster/clam/mussel) tags be kept on file after the last shellfish is sold or served?", options: ["7 days", "30 days", "90 days", "1 year"], correctIndex: 2, explanation: "FDA Food Code requires shellstock tags to be retained for 90 days from the date the last shellfish was sold/served." },
  { id: "fm5", prompt: "What minimum clearance off the floor is required for dry food storage shelves to support pest control and cleaning?", options: ["2 inches", "6 inches (15 cm)", "12 inches", "Floor level is acceptable"], correctIndex: 1, explanation: "Store food and single-use items at least 6 inches off the floor." },
  { id: "fm6", prompt: "Which event is an imminent health hazard requiring immediate closure and notification of the regulatory authority?", options: ["A broken microwave", "Sewage backup, loss of hot water, or extended power outage", "Running out of napkins", "A burned-out dining room bulb"], correctIndex: 1, explanation: "Sewage backup, loss of hot water, or extended power outage are imminent health hazards." },
];

const ALLERGEN_QUESTIONS: Question[] = [
  { id: "al1", prompt: "How many major food allergens are recognized under US federal law (FALCPA & FASTER Act)?", options: ["5", "7", "9 (including Sesame)", "12"], correctIndex: 2, explanation: "Sesame became the 9th major allergen under the FASTER Act effective Jan 1, 2023." },
  { id: "al2", prompt: "Which ingredient was added as the 9th major food allergen under the FASTER Act?", options: ["Mustard", "Sesame", "Celery", "Sulfites"], correctIndex: 1, explanation: "Sesame (including tahini, benne, and sesame oil) is the 9th major US allergen." },
  { id: "al3", prompt: "Does deep-frying or boiling food destroy food allergen proteins?", options: ["Yes, above 165°F", "Yes, after 10 minutes", "No, cooking does not destroy allergens", "Only in pressure cookers"], correctIndex: 2, explanation: "Allergen proteins are heat-stable; cooking does not make an allergen safe." },
  { id: "al4", prompt: "What is the difference between cross-contamination and cross-contact?", options: ["They are identical", "Cross-contact is allergen transfer; cross-contamination is pathogen transfer", "Cross-contact only happens with raw beef", "Cross-contact is fixed by reheating"], correctIndex: 1, explanation: "Cross-contact occurs when an allergen protein transfers to an allergen-free food." },
  { id: "al5", prompt: "What is the difference between a food allergy and lactose intolerance?", options: ["Both cause anaphylaxis", "A food allergy is an immune response; lactose intolerance is a digestive enzyme deficiency", "Lactose intolerance is fatal", "There is no difference"], correctIndex: 1, explanation: "Food allergies trigger immune reactions (including anaphylaxis), whereas intolerances are digestive." },
  { id: "al6", prompt: "Which hidden allergen is commonly found in traditional Worcestershire sauce and Caesar dressing?", options: ["Peanuts", "Fish (anchovies)", "Tree nuts", "Sesame"], correctIndex: 1, explanation: "Traditional Worcestershire sauce and Caesar dressing contain anchovies (fish)." },
  { id: "al7", prompt: "Does alcohol-based hand sanitizer remove food allergen proteins from a cook's hands?", options: ["Yes, completely", "No—hands must be washed thoroughly with soap and running water for 20 seconds", "Only if used twice", "Only for peanut oil"], correctIndex: 1, explanation: "Hand sanitizer does not remove allergen proteins; wash with soap and water and put on fresh gloves." },
  { id: "al8", prompt: "What should you do if a customer shows signs of anaphylaxis (swelling throat, trouble breathing, dizziness)?", options: ["Offer water and wait", "Call 911 immediately and assist with epinephrine (outer mid-thigh) if available", "Give them an antihistamine pill and send them home", "Give them bread"], correctIndex: 1, explanation: "Call 911 immediately and administer epinephrine into the outer mid-thigh for suspected anaphylaxis." },
  { id: "al9", prompt: "If you accidentally touch a peanut butter spoon while prepping an allergen-free meal, what must you do?", options: ["Wipe the food with a napkin", "Discard and remake the meal with clean, sanitized tools and fresh gloves", "Cook it longer", "Serve it anyway"], correctIndex: 1, explanation: "Once cross-contact occurs, the meal must be discarded and remade from scratch." },
  { id: "al10", prompt: "Why should a cook never simply pick croutons or cheese off a finished salad for a guest with a wheat or dairy allergy?", options: ["It takes too long", "Microscopic allergen proteins remain on the lettuce (cross-contact)", "It violates portion sizes", "It is only a problem for hot food"], correctIndex: 1, explanation: "Picking off an allergen leaves trace proteins behind; the dish must be remade fresh." },
  { id: "al11", prompt: "Why must kitchen staff check ingredient labels on every new delivery?", options: ["To count calories", "Manufacturers may change recipes or suppliers without notice on the outer box", "Only for expiration dates", "It is only needed once a year"], correctIndex: 1, explanation: "Formulations change without warning; always verify ingredient labels on every delivery." },
  { id: "al12", prompt: "How should an allergen-free plate be delivered to the guest's table?", options: ["Stacked under other plates to save trips", "Carried separately with clean hands and verbally confirmed with the guest", "Left on the counter for 10 minutes", "Mixed with garnish from another dish"], correctIndex: 1, explanation: "Deliver allergen-free dishes separately with clean hands and confirm the order with the guest." },
];

const OSHA_QUESTIONS: Question[] = [
  { id: "os1", prompt: "Under OSHA HazCom (29 CFR 1910.1200), how many standardized sections does every Safety Data Sheet (SDS) have?", options: ["6", "10", "16", "24"], correctIndex: 2, explanation: "Every GHS-compliant SDS has 16 standardized sections." },
  { id: "os2", prompt: "Which two Signal Words are used on GHS chemical labels?", options: ["Caution and Stop", "Danger (more severe) and Warning (less severe)", "Toxic and Safe", "Notice and Alert"], correctIndex: 1, explanation: "GHS labels use 'Danger' for more severe hazards and 'Warning' for less severe hazards." },
  { id: "os3", prompt: "Why must bleach never be mixed with ammonia or acid cleaners?", options: ["It stains tiles", "It releases toxic chloramine or chlorine gas", "It stops foaming", "It voids mop warranties"], correctIndex: 1, explanation: "Mixing bleach with ammonia or acids creates dangerous toxic gases." },
  { id: "os4", prompt: "What does Lockout/Tagout (LOTO, 29 CFR 1910.147) prevent?", options: ["Door theft", "Unexpected energization or startup of machinery during servicing/cleaning", "Time-clock tampering", "Chemical evaporation"], correctIndex: 1, explanation: "LOTO isolates hazardous energy before cleaning, unjamming, or servicing equipment." },
  { id: "os5", prompt: "Who is allowed to remove a personal Lockout/Tagout (LOTO) lock from a machine?", options: ["Any coworker on the next shift", "Only the exact employee who applied it (unless strict emergency verification rules apply)", "The janitor", "Anyone with bolt cutters"], correctIndex: 1, explanation: "A personal LOTO lock may only be removed by the employee who placed it." },
  { id: "os6", prompt: "Within how many seconds must an emergency eyewash station be reachable where corrosive chemicals are used?", options: ["60 seconds", "10 seconds (approx. 55 feet, unobstructed)", "5 minutes", "Only in the basement"], correctIndex: 1, explanation: "ANSI/OSHA requires emergency eyewash stations to be unobstructed and reachable within 10 seconds." },
  { id: "os7", prompt: "What is the minimum clear working space required in front of electrical breaker panels?", options: ["12 inches", "24 inches", "36 inches", "60 inches"], correctIndex: 2, explanation: "Maintain at least 36 inches of unobstructed clearance in front of electrical panels." },
  { id: "os8", prompt: "Which is the safest lifting technique?", options: ["Bend at the waist with straight legs", "Keep the load close to your body, bend at the knees, and avoid twisting", "Twist your torso while holding the box", "Hold the box away from your chest"], correctIndex: 1, explanation: "Lift with your legs, keep the load close, and pivot your feet instead of twisting." },
  { id: "os9", prompt: "Can cleaning chemicals be poured into empty water bottles or food containers?", options: ["Yes, if written on with marker", "No—never put chemicals in food/beverage containers", "Only for one shift", "Only soap"], correctIndex: 1, explanation: "Never store chemicals in food or drink containers." },
  { id: "os10", prompt: "Within how many hours must an employer report a work-related fatality vs. an inpatient hospitalization to OSHA?", options: ["24 hours for fatality; 7 days for hospitalization", "8 hours for fatality; 24 hours for inpatient hospitalization, amputation, or eye loss", "72 hours for both", "1 year"], correctIndex: 1, explanation: "Report fatalities within 8 hours and inpatient hospitalizations, amputations, or eye loss within 24 hours." },
  { id: "os11", prompt: "In the Hierarchy of Controls, what is PPE (Personal Protective Equipment)?", options: ["The first and only control needed", "The last line of defense after elimination, substitution, engineering, and administrative controls", "Optional for part-time staff", "Only for managers"], correctIndex: 1, explanation: "PPE is the last line of defense when hazards cannot be fully engineered out." },
  { id: "os12", prompt: "What does OSHA Section 11(c) prohibit?", options: ["Wearing safety glasses", "Retaliating against an employee for reporting a safety hazard or injury in good faith", "Using ladders", "Posting SDS binders"], correctIndex: 1, explanation: "OSHA Section 11(c) strictly protects whistleblowers from workplace retaliation." },
];

const FIRE_QUESTIONS: Question[] = [
  { id: "fr1", prompt: "What are the four elements of the Fire Tetrahedron?", options: ["Wood, Water, Wind, Spark", "Fuel, Heat, Oxygen, and an uninhibited Chemical Chain Reaction", "Smoke, Ash, Flame, Air", "Gas, Metal, Cloth, Oil"], correctIndex: 1, explanation: "The Fire Tetrahedron consists of Fuel, Heat, Oxygen, and a Chemical Chain Reaction." },
  { id: "fr2", prompt: "What does the 'PASS' acronym stand for when using a fire extinguisher?", options: ["Push, Aim, Spray, Stop", "Pull, Aim, Squeeze, Sweep", "Point, Activate, Stand, Step", "Prepare, Alert, Spray, Secure"], correctIndex: 1, explanation: "Pull the pin, Aim low at the base, Squeeze the handle, Sweep side to side." },
  { id: "fr3", prompt: "Under OSHA 29 CFR 1910.157 & NFPA 10, which extinguisher class is specifically required for commercial kitchen cooking oils and fats?", options: ["Class A", "Class C", "Class D", "Class K"], correctIndex: 3, explanation: "Class K wet-chemical extinguishers are required for commercial kitchen cooking oils and fats." },
  { id: "fr4", prompt: "Which multipurpose extinguisher class covers ordinary combustibles (A), flammable liquids (B), and energized electrical equipment (C)?", options: ["Class K", "Class D", "Class ABC", "Water-only Class A"], correctIndex: 2, explanation: "ABC multipurpose dry-chemical extinguishers handle Class A, B, and C fires." },
  { id: "fr5", prompt: "Why must you NEVER use a water extinguisher on a Class B grease fire or Class C electrical fire?", options: ["Water is too cold", "Water spreads burning liquid/grease and conducts electricity, risking electrocution", "Water evaporates too slowly", "Water damages the pin"], correctIndex: 1, explanation: "Water causes violent grease splatter and conducts electricity." },
  { id: "fr6", prompt: "In the RACE acronym, what does 'C' stand for?", options: ["Call a friend", "Contain the fire by closing doors behind you", "Carry valuables", "Check sprinklers"], correctIndex: 1, explanation: "Rescue, Alarm, Contain (close doors), Extinguish/Evacuate." },
  { id: "fr7", prompt: "When should you evacuate instead of attempting to use a fire extinguisher?", options: ["When the fire is spreading, smoke fills the room, or your exit path is threatened", "Only after 5 minutes", "Never—always fight the fire", "Only if sprinklers fail"], correctIndex: 0, explanation: "Life safety comes first; evacuate immediately if the fire is not small and contained with a clear exit behind you." },
  { id: "fr8", prompt: "How much vertical clearance must be maintained below automatic fire sprinkler heads?", options: ["2 inches", "6 inches", "At least 18 inches (45 cm)", "No clearance needed"], correctIndex: 2, explanation: "Maintain at least 18 inches of vertical clearance below sprinkler deflectors." },
  { id: "fr9", prompt: "How often must portable fire extinguishers undergo a visual inspection (checking gauge, pin, and access)?", options: ["Monthly", "Every 5 years", "Every 10 years", "Only after a fire"], correctIndex: 0, explanation: "OSHA 29 CFR 1910.157 and NFPA 10 require monthly visual inspections and annual certified maintenance." },
  { id: "fr10", prompt: "Before opening a closed door during a fire evacuation, what should you do?", options: ["Kick it open immediately", "Feel the door and doorknob with the back of your hand; if hot, use an alternate exit", "Pour water on it", "Wait 10 minutes"], correctIndex: 1, explanation: "Always check a closed door for heat with the back of your hand before opening." },
  { id: "fr11", prompt: "Why should elevators NEVER be used during a fire emergency?", options: ["They are too slow", "Power may fail, shafts fill with smoke, and firefighters need them", "They only go down", "They trigger alarms"], correctIndex: 1, explanation: "Never use elevators during a fire; always use marked stairwells." },
  { id: "fr12", prompt: "When may evacuated employees re-enter the building after a fire alarm?", options: ["As soon as they stop smelling smoke", "Only after the Fire Department or Incident Commander gives the official 'All Clear'", "After 5 minutes", "Whenever they need their keys"], correctIndex: 1, explanation: "Never re-enter until the Fire Department or Incident Commander declares the building safe." },
];

const HARASSMENT_QUESTIONS: Question[] = [
  { id: "hr1", prompt: "What are the two legal categories of unlawful workplace harassment?", options: ["Verbal and Written", "Quid Pro Quo and Hostile Work Environment", "Shift and Salary", "Minor and Major"], correctIndex: 1, explanation: "Quid Pro Quo and Hostile Work Environment are the two legal categories." },
  { id: "hr2", prompt: "Which federal law protects employees age 40 and older from age-based harassment and discrimination?", options: ["Title VII", "ADEA (Age Discrimination in Employment Act)", "OSHA", "FALCPA"], correctIndex: 1, explanation: "The ADEA protects workers age 40 and older." },
  { id: "hr3", prompt: "Can unlawful harassment come from a customer, vendor, or digital group chat?", options: ["No, only from a direct boss", "Yes—unwelcome conduct from anyone in the work environment counts, including digital spaces", "Only inside the building", "Only during clocked-in hours"], correctIndex: 1, explanation: "Employers must address harassment from supervisors, peers, third parties, and digital work channels." },
  { id: "hr4", prompt: "What is Quid Pro Quo harassment?", options: ["Repeated off-color jokes by a coworker", "When a supervisor conditions a job benefit (raise, promotion, schedule) on submitting to unwelcome conduct", "A disagreement about shift duties", "A customer complaint"], correctIndex: 1, explanation: "Quid Pro Quo ('this for that') ties employment decisions to submitting to unwelcome conduct." },
  { id: "hr5", prompt: "Does saying 'I was only joking' excuse unwelcome conduct based on a protected characteristic?", options: ["Yes, if others laughed", "No—impact matters, not intent", "Yes, on Fridays", "Yes, if it was a text message"], correctIndex: 1, explanation: "Intent does not excuse unwelcome conduct; a reasonable person standard applies." },
  { id: "hr6", prompt: "What is unlawful retaliation?", options: ["Training a new hire", "Punishing someone for reporting harassment in good faith or participating in an investigation", "Scheduling a break", "Writing a policy"], correctIndex: 1, explanation: "Retaliation for good-faith reporting or participating as a witness is strictly illegal." },
  { id: "hr7", prompt: "What are the 4 D's of Bystander Intervention?", options: ["Deny, Delay, Depart, Dismiss", "Direct, Distract, Delegate, Delay", "Discuss, Debate, Decide, Drop", "Document, Delete, Defer, Ignore"], correctIndex: 1, explanation: "Direct, Distract, Delegate, and Delay are safe, effective bystander tools." },
  { id: "hr8", prompt: "Which bystander tactic involves interrupting a tense situation indirectly (e.g., asking a work question) to give the target an exit?", options: ["Direct", "Distract", "Delegate", "Delay"], correctIndex: 1, explanation: "Distract interrupts the interaction safely without direct confrontation." },
  { id: "hr9", prompt: "If an employee reports harassment to a supervisor but asks them 'not to tell anyone,' what must the supervisor do?", options: ["Keep it a complete secret and do nothing", "Document facts objectively, explain confidentiality limits, and escalate immediately to HR/leadership", "Tell the accused person to apologize privately", "Wait for a second complaint"], correctIndex: 1, explanation: "Supervisors have a legal duty to escalate complaints to HR and cannot promise absolute secrecy." },
  { id: "hr10", prompt: "Which of the following is an example of prohibited retaliation after a harassment report?", options: ["Conducting an impartial investigation", "Cutting the reporter's hours, moving them to undesirable shifts, or excluding them from meetings", "Separating schedules neutrally at the reporter's request", "Reviewing company policy"], correctIndex: 1, explanation: "Adverse changes to hours, shifts, pay, or inclusion after a report constitute illegal retaliation." },
  { id: "hr11", prompt: "What does the Pregnant Workers Fairness Act (PWFA) require covered employers to provide?", options: ["Nothing", "Reasonable accommodations for known pregnancy-related limitations unless it causes undue hardship", "Only unpaid leave", "Only for managers"], correctIndex: 1, explanation: "PWFA requires reasonable accommodations for pregnancy, childbirth, and related conditions." },
  { id: "hr12", prompt: "Why should a witness or target document incidents of harassment promptly?", options: ["To post on social media", "Accurate dates, times, quotes, and witness names are vital for an objective HR investigation", "To avoid talking to HR", "It is not helpful"], correctIndex: 1, explanation: "Objective, contemporaneous notes help investigators verify facts accurately." },
];

const PEDIATRIC_CPR_LESSONS: Lesson[] = [
  {
    title: "Pediatric Chain of Survival, Scene Safety & Age Definitions (ILCOR/AHA)",
    summary: "Unlike adults, pediatric cardiac arrest is most often secondary to respiratory failure or shock, making prevention and early airway support critical.",
    points: [
      "Per ILCOR and AHA/ECC Pediatric Guidelines, an Infant is defined as under 1 year of age (excluding newborns in the delivery room), and a Child is defined as 1 year of age to the onset of puberty (chest/underarm hair in males, breast development in females).",
      "The Pediatric Chain of Survival begins with prevention of injury and respiratory arrest, followed by early high-quality CPR, rapid activation of EMS, pediatric advanced life support, and integrated post-cardiac arrest care.",
      "Always verify scene safety first (hazards, traffic, water, electrical cords, or unsafe caregivers) before approaching the child or infant.",
      "Check responsiveness: tap a child's shoulders and shout; for an infant, tap the bottom of the heel/foot gently and speak loudly while scanning the chest/abdomen for normal breathing for at least 5 seconds and no more than 10 seconds.",
      "Agonal gasps are not normal breathing—treat them as cardiac arrest and begin CPR immediately.",
      "Witnessed vs. unwitnessed collapse when alone: if you witness a sudden collapse in a child or infant, call 911 and retrieve an AED immediately; if the arrest was unwitnessed (likely asphyxial), perform 2 minutes (5 cycles of 30:2) of CPR first before leaving to call 911 and get an AED.",
    ],
    knowledgeCheck: {
      prompt: "If you are completely alone and find an unresponsive infant after an unwitnessed collapse, what is the recommended sequence?",
      options: [
        "Leave immediately to search for an AED for 5 minutes before touching the infant",
        "Perform 2 minutes (5 cycles of 30:2) of CPR first, then call 911 and retrieve an AED",
        "Wait for a bystander to arrive before starting compressions",
        "Give 5 back slaps before checking for breathing",
      ],
      correctIndex: 1,
      explanation: "Because unwitnessed pediatric arrests are usually asphyxial (respiratory), ILCOR/AHA guidelines recommend 2 minutes (5 cycles of 30:2) of immediate CPR before leaving to activate EMS.",
    },
  },
  {
    title: "Infant CPR Mechanics (1-Rescuer & 2-Rescuer Techniques)",
    summary: "Delivering precise, gentle-yet-effective compressions to an infant requires specialized hand placement and depth control.",
    points: [
      "Place the infant supine on a firm, flat surface (such as a table or floor); never perform CPR on a soft crib mattress or adult lap.",
      "For a single rescuer, place two fingers (middle and ring fingers) of one hand on the center of the chest just below the nipple line (lower half of the sternum), avoiding the xiphoid process.",
      "For two rescuers, use the preferred two-thumb encircling hands technique: wrap both hands around the infant's chest with fingers supporting the back and both thumbs placed side-by-side on the lower half of the sternum.",
      "Compress the infant's chest to a depth of approximately 1.5 inches (4 cm), or about one-third the anteroposterior (AP) diameter of the chest, at a rate of 100 to 120 compressions per minute.",
      "Allow complete chest recoil after every compression without lifting your fingers or thumbs off the chest wall.",
      "Compression-to-ventilation ratio: 30:2 for a single rescuer, and 15:2 when two trained rescuers are present.",
    ],
    knowledgeCheck: {
      prompt: "What is the recommended compression depth and 2-rescuer ratio for an infant (<1 year)?",
      options: [
        "2.4 inches at a 30:2 ratio",
        "1.5 inches (4 cm, ~1/3 chest depth) at a 15:2 ratio",
        "0.5 inches at a 5:1 ratio",
        "2.0 inches at a 15:1 ratio",
      ],
      correctIndex: 1,
      explanation: "Infant CPR targets ~1.5 inches (4 cm, or 1/3 AP chest diameter) at 100–120/min, switching to a 15:2 ratio with 2 rescuers.",
    },
  },
  {
    title: "Child CPR Mechanics (1 Year to Puberty) & Rescue Breathing",
    summary: "Child CPR bridges infant and adult techniques while maintaining >80% chest compression fraction.",
    points: [
      "For a child (1 year to puberty), place the heel of one hand—or two hands for larger children—on the lower half of the sternum (center of the chest between the nipples).",
      "Compress to a depth of approximately 2 inches (5 cm), or about one-third the anteroposterior chest diameter, at 100 to 120 compressions per minute with full chest recoil.",
      "Use a 30:2 compression-to-ventilation ratio for 1 rescuer and 15:2 for 2 rescuers (unless an advanced airway is in place, in which case deliver continuous compressions with 1 breath every 2–3 seconds).",
      "Open the airway with a gentle head-tilt/chin-lift (avoid overextending the neck in small children and infants, which can kink the airway; aim for a neutral 'sniffing' position in infants).",
      "Deliver each rescue breath over 1 second just until visible chest rise occurs; for infants, seal your mouth or mask over both the infant's mouth and nose simultaneously.",
      "If a child or infant has a definite central pulse (≥60 bpm) but is not breathing normally, provide rescue breathing at 1 breath every 2–3 seconds (20–30 breaths/min); if the pulse drops below 60 bpm with signs of poor perfusion, start chest compressions immediately.",
    ],
  },
  {
    title: "Pediatric AED Operation & Pad Placement",
    summary: "Early defibrillation with age-appropriate energy attenuation is safe and life-saving for shockable pediatric rhythms.",
    points: [
      "Power on the AED as soon as it arrives and follow voice/visual prompts while minimizing interruptions in chest compressions (<10 seconds).",
      "Use pediatric attenuator pads or a pediatric key/switch for children under 8 years of age or weighing less than 55 lbs (25 kg), including infants.",
      "If pediatric pads or an attenuator key are unavailable, do NOT withhold defibrillation—use standard adult AED pads on the child or infant.",
      "Pad placement on small chests: if pads would touch or overlap in the standard front-chest position, place them anterior-posterior (one pad centered on the front chest over the sternum, and the second pad centered on the back between the shoulder blades).",
      "Dry the chest thoroughly if wet (e.g., after a pool/bath submersion) and ensure no one is touching the child before pressing Shock.",
      "Immediately after shock delivery or 'No shock advised,' resume chest compressions without pausing to check a pulse.",
    ],
  },
  {
    title: "Infant Choking Relief (Responsive & Unresponsive)",
    summary: "Infants have narrow airways easily obstructed by food, small toys, or liquids; abdominal thrusts are never used on infants.",
    points: [
      "Recognize severe airway obstruction in an infant: silent cough, inability to cry or make sound, high-pitched stridor, panicked expression, or cyanosis (bluish lips/skin); if the infant is coughing forcefully, do not interfere.",
      "NEVER perform abdominal thrusts (Heimlich maneuver) on an infant under 1 year of age, as this can rupture the liver or spleen.",
      "Responsive choking infant: kneel or sit, support the infant's head and jaw with one hand (avoid compressing soft neck tissue), and lay the infant face-down along your forearm with the head lower than the chest.",
      "Deliver 5 firm back slaps with the heel of your hand between the infant's shoulder blades.",
      "Turn the infant face-up as a unit while supporting the head and neck, keeping the head lower than the chest, and deliver 5 chest thrusts using two fingers on the lower half of the sternum (just below the nipple line).",
      "Repeat cycles of 5 back slaps and 5 chest thrusts until the object is expelled or the infant becomes unresponsive; if unresponsive, call 911, start infant CPR, and look inside the mouth before each set of breaths (remove visible objects only—never blind finger sweep).",
    ],
  },
  {
    title: "Child Choking Relief & Pediatric Emergency Prevention",
    summary: "Prompt back blows, abdominal thrusts, and caregiver prevention strategies reduce fatal pediatric airway and submersion incidents.",
    points: [
      "For a responsive choking child (≥1 year) who cannot speak, cough forcefully, or breathe: kneel behind the child if needed to match their height and deliver cycles of 5 firm back blows followed by 5 abdominal thrusts just above the navel.",
      "If the child becomes unresponsive, lower them gently to a firm surface, call 911, and begin CPR (30:2), checking the mouth for a visible object before giving rescue breaths.",
      "Prevent choking hazards for children under 4 years: cut grapes, cherry tomatoes, and hot dogs lengthwise into quarters; avoid whole nuts, popcorn, hard candies, and small toy parts that fit through a toilet-paper tube.",
      "Safe sleep (AAP): place infants alone, on their back, in a bare crib with a firm mattress—no loose blankets, pillows, bumper pads, or plush toys.",
      "Drowning prevention: maintain constant 'touch supervision' around pools, bathtubs, and buckets, install four-sided isolation fencing with self-latching gates, and learn CPR.",
      "After any choking rescue involving abdominal thrusts or chest thrusts, recommend prompt medical evaluation to rule out internal injury or retained airway fragments.",
    ],
  },
];

const HIPAA_LESSONS: Lesson[] = [
  {
    title: "HIPAA Overview, Covered Entities, Business Associates & PHI (45 CFR Part 160)",
    summary: "The Health Insurance Portability and Accountability Act establishes federal standards to protect sensitive patient health information.",
    points: [
      "HIPAA is enforced by the U.S. Department of Health and Human Services (HHS) Office for Civil Rights (OCR) under 45 CFR Parts 160 and 164.",
      "Covered Entities include: 1) Health plans (insurers, HMOs, Medicare/Medicaid), 2) Healthcare clearinghouses, and 3) Healthcare providers who transmit any health information electronically in connection with standard transactions.",
      "Business Associates are third-party vendors or contractors (e.g., billing companies, cloud EHR hosts, IT support, shredders, legal/accounting firms) that create, receive, maintain, or transmit PHI on behalf of a Covered Entity—and must sign a Business Associate Agreement (BAA).",
      "Protected Health Information (PHI) is any individually identifiable health information in any form (electronic, paper, or oral) relating to a person's past, present, or future physical/mental health, healthcare provision, or payment.",
      "HIPAA defines 18 specific identifiers (including name, geographic subdivisions smaller than a state, dates other than year, phone/fax numbers, email, SSN, MRN, account numbers, photos, IP addresses, and biometric identifiers); removing all 18 creates De-Identified data not subject to HIPAA.",
      "ePHI refers specifically to Protected Health Information created, stored, or transmitted in electronic form.",
    ],
    knowledgeCheck: {
      prompt: "Which of the following constitutes Protected Health Information (PHI) under HIPAA?",
      options: [
        "Only electronic medical records stored in a hospital EHR",
        "Any individually identifiable health information in electronic, paper, or oral form",
        "Only Social Security Numbers and credit card numbers",
        "De-identified population statistics with all 18 identifiers removed",
      ],
      correctIndex: 1,
      explanation: "PHI includes individually identifiable health information in any medium—electronic (ePHI), paper, or spoken/oral.",
    },
  },
  {
    title: "The HIPAA Privacy Rule, Permitted Uses & Minimum Necessary Standard",
    summary: "The Privacy Rule governs how PHI may be used and disclosed while guaranteeing patients control over their health records.",
    points: [
      "Under the Privacy Rule (45 CFR Part 164 Subpart E), Covered Entities may use or disclose PHI without written patient authorization for Treatment, Payment, and Healthcare Operations (TPO).",
      "The Minimum Necessary Standard requires staff to limit uses, disclosures, and requests for PHI to the minimum amount needed to accomplish the intended purpose (note: Treatment disclosures between clinicians are exempt from Minimum Necessary so care is not delayed).",
      "Most other uses—such as marketing, sale of PHI, or disclosing psychotherapy notes—require a specific, signed written HIPAA Authorization from the patient.",
      "Notice of Privacy Practices (NPP): providers must give patients a written notice explaining how their PHI is used and their privacy rights, and make a good-faith effort to obtain written acknowledgment of receipt.",
      "Patient Rights under HIPAA include: the right to inspect and obtain a copy of their records (generally within 30 days), the right to request amendments, the right to an accounting of disclosures, and the right to request restrictions or confidential communications.",
      "Role-Based Access Control: never look up the chart of a coworker, neighbor, family member, or celebrity out of curiosity ('snooping'); accessing a chart without a legitimate job-related need is a serious HIPAA violation.",
    ],
    knowledgeCheck: {
      prompt: "For which three core purposes (TPO) may a Covered Entity use or disclose PHI without a separate written patient authorization?",
      options: [
        "Training, Marketing, and Research",
        "Treatment, Payment, and Healthcare Operations",
        "Taxes, Payroll, and Outreach",
        "Telemarketing, Publishing, and Outsourcing",
      ],
      correctIndex: 1,
      explanation: "HIPAA permits uses and disclosures of PHI without written authorization for Treatment, Payment, and Healthcare Operations (TPO).",
    },
  },
  {
    title: "The HIPAA Security Rule: Administrative, Physical & Technical Safeguards",
    summary: "The Security Rule (45 CFR Part 164 Subpart C) protects the confidentiality, integrity, and availability of ePHI.",
    points: [
      "The CIA Triad of the HIPAA Security Rule: Confidentiality (preventing unauthorized access), Integrity (preventing improper alteration or destruction), and Availability (ensuring authorized users can access ePHI when needed).",
      "Administrative Safeguards: conducting regular Risk Analyses, assigning a Security Officer, implementing workforce clearance and sanctions policies, security awareness training, and contingency/disaster recovery plans.",
      "Physical Safeguards: facility access controls (badges, visitor logs), workstation security (privacy screens, positioning monitors away from public view), and strict device/media disposal (wiping, degaussing, or shredding old hard drives).",
      "Technical Safeguards: unique user IDs (never share logins or passwords), automatic logoff/screen lock after inactivity, role-based access controls, audit logs tracking who viewed ePHI, and encryption of ePHI both at rest and in transit.",
      "Never send unencrypted ePHI via standard personal email, SMS text, or unapproved messaging apps; use encrypted portals or organization-approved secure messaging.",
      "Never store ePHI on unencrypted personal USB drives, personal laptops, or public cloud folders.",
    ],
  },
  {
    title: "Everyday Workplace Privacy: Oral, Paper, Remote Work & Social Media",
    summary: "Most day-to-day HIPAA violations happen through casual conversation, unattended paperwork, or careless smartphone use.",
    points: [
      "Oral privacy ('incidental disclosures'): lower your voice in hallways, waiting rooms, elevators, and cafeterias; never discuss patient names or diagnoses in public areas.",
      "Paper and fax hygiene: never leave printed charts, intake forms, or lab results face-up on counters; retrieve faxes immediately, verify fax numbers before sending, and dispose of paper PHI in locked cross-cut shred bins (never regular trash).",
      "Workstation discipline: lock your computer screen (Win+L or Ctrl+Cmd+Q) every single time you step away, even for 10 seconds.",
      "Social media zero-tolerance: never post photos, videos, stories, or 'de-identified' anecdotes about patients on social media—even without a name, details like time, injury, or background can identify a patient.",
      "Remote/hybrid work safeguards: use a company-managed VPN, sit where family members or roommates cannot see your screen or overhear calls, and keep paper PHI locked when not in use.",
      "Phishing & social engineering: verify caller identity before disclosing PHI over the phone, and never click suspicious links or share MFA codes with anyone claiming to be IT.",
    ],
  },
  {
    title: "HIPAA Breach Notification Rule & Incident Response",
    summary: "When unsecured PHI is compromised, rapid internal reporting and timely regulatory notification are legally required.",
    points: [
      "A Breach is generally defined as an impermissible acquisition, access, use, or disclosure of unsecured PHI that compromises its security or privacy.",
      "A 4-factor risk assessment evaluates: 1) Nature and extent of PHI involved, 2) Unauthorized person who used/received it, 3) Whether PHI was actually acquired or viewed, and 4) Extent to which the risk has been mitigated.",
      "Encryption safe harbor: if lost or stolen ePHI (such as a stolen laptop) was properly encrypted according to NIST standards and the key was not compromised, it is considered 'secured' and generally not a reportable breach.",
      "Breach Notification timelines: Covered Entities must notify affected individuals without unreasonable delay and no later than 60 calendar days after discovery.",
      "For breaches affecting 500 or more individuals in a state/jurisdiction, the Covered Entity must notify HHS OCR and prominent media outlets within 60 days; breaches affecting fewer than 500 individuals must be logged and reported to HHS annually (within 60 days of the end of the calendar year).",
      "Employee duty: report any suspected privacy incident, misdirected fax/email, lost device, or unauthorized access to your Privacy/Security Officer immediately—never try to cover up a mistake.",
    ],
  },
  {
    title: "Enforcement, Civil & Criminal Penalties & Ethical Culture",
    summary: "HIPAA violations carry severe tiered financial penalties, criminal liability for intentional misuse, and loss of patient trust.",
    points: [
      "HHS OCR enforces HIPAA through complaint investigations, breach audits, Corrective Action Plans (CAPs), and tiered Civil Monetary Penalties (adjusted annually for inflation).",
      "Four Civil Penalty Tiers range from Tier 1 (unknowing violation despite reasonable diligence) up to Tier 4 (willful neglect not corrected within 30 days), reaching tens of thousands of dollars per violation and millions per year.",
      "Criminal penalties enforced by the Department of Justice (DOJ) apply to knowing wrongful disclosure or obtaining PHI under false pretenses—and up to 10 years in prison + $250,000 fine when done with intent to sell, transfer, or use PHI for commercial advantage, personal gain, or malicious harm.",
      "Whistleblower protection: employees who report suspected HIPAA violations in good faith to OCR or law enforcement are protected from employer retaliation.",
      "State privacy laws that are more stringent than HIPAA (such as stricter rules for HIV status, mental health, or substance use disorder records under 42 CFR Part 2) take precedence over HIPAA.",
      "Building a culture of privacy means treating every patient's data with the same care and respect you would expect for your own family's medical records.",
    ],
  },
];

const MENTAL_HEALTH_LESSONS: Lesson[] = [
  {
    title: "Mental Health Literacy, Stigma Reduction & Early Warning Signs",
    summary: "Recognizing early changes in mood, behavior, and functioning enables compassionate support before a crisis escalates.",
    points: [
      "Mental health conditions—including anxiety disorders, major depression, PTSD, and substance use disorders—are common, treatable medical conditions, not personal weaknesses or character flaws.",
      "Workplace stressors, burnout, traumatic events, grief, and financial strain can trigger or worsen mental health challenges across any role or industry.",
      "Recognize behavioral warning signs: persistent sadness or irritability, social withdrawal, sudden drop in work performance, missed shifts, extreme fatigue, noticeable changes in hygiene, or uncharacteristic anger/agitation.",
      "Recognize physical and cognitive signs: difficulty concentrating, indecisiveness, panic symptoms (racing heart, shortness of breath, dizziness), or statements of hopelessness.",
      "Reduce stigma by using person-first, non-judgmental language (e.g., 'a person experiencing depression' rather than labeling someone by a diagnosis) and treating mental health concerns with the same seriousness as physical injuries.",
      "Confidentiality and boundaries: respect a colleague's privacy, avoid diagnosing or offering unsolicited medical advice, and connect them with professional support.",
    ],
    knowledgeCheck: {
      prompt: "What is the role of a workplace Mental Health First Aider when noticing a colleague in distress?",
      options: [
        "Diagnose their condition and prescribe coping medications",
        "Offer non-judgmental support, listen actively, and connect them with professional or organizational resources",
        "Announce their struggles to the team so everyone can watch them",
        "Wait until they miss a full week of work before saying anything",
      ],
      correctIndex: 1,
      explanation: "Mental Health First Aiders do not diagnose or treat; they listen non-judgmentally, offer reassurance, and connect people to qualified professional care.",
    },
  },
  {
    title: "The ALGEE / Supportive Action Framework & Active Listening",
    summary: "A structured five-step supportive framework guides safe, empathetic conversations with someone experiencing distress.",
    points: [
      "Assess for risk of suicide or self-harm: always prioritize safety first if someone expresses thoughts of dying, hopelessness, or self-injury.",
      "Listen non-judgmentally: choose a private, quiet space, maintain open relaxed posture, give undivided attention, and avoid interrupting, lecturing, or minimizing feelings ('at least...' or 'just cheer up').",
      "Use validating, open-ended phrases: 'I've noticed you seem really overwhelmed lately—I care about how you're doing. Do you want to talk about what's going on?'",
      "Give reassurance and information: remind the person that distress is temporary, mental health challenges are common, and effective help is available.",
      "Encourage appropriate professional help: share Employee Assistance Program (EAP) contacts, primary care, licensed therapists, or the 988 Suicide & Crisis Lifeline.",
      "Encourage self-help and other support strategies: trusted family/friends, peer support groups, rest, hydration, and reducing immediate workload pressures where possible.",
    ],
    knowledgeCheck: {
      prompt: "Which response best demonstrates non-judgmental active listening?",
      options: [
        "\"You shouldn't feel that way—other people have it much worse.\"",
        "\"That sounds really heavy. I'm here to listen if you want to share more.\"",
        "\"Just take a deep breath and stop thinking about it.\"",
        "\"I'm sure you'll be fine by tomorrow.\"",
      ],
      correctIndex: 1,
      explanation: "Validating the person's experience without minimizing, lecturing, or rushing to fix it builds trust and psychological safety.",
    },
  },
  {
    title: "Verbal De-Escalation Principles & Personal Safety",
    summary: "Calm, predictable verbal de-escalation lowers emotional arousal and prevents agitated situations from turning physical.",
    points: [
      "Ensure physical safety first: maintain a safe reaction distance (at least two arm's lengths), angle your body slightly (non-confrontational stance), keep your hands visible and relaxed, and position yourself with an unobstructed path to an exit.",
      "Control your own tone and pace: speak slowly, calmly, and at a slightly lower volume than the agitated person; never yell, argue, or match their anger.",
      "Respect personal space and reduce stimulation: ask bystanders to step back, lower loud music/TVs if possible, and avoid sudden movements or pointing fingers.",
      "Focus on feelings and immediate needs rather than rules or blame: 'I can see how frustrating this delay is. Let's figure out what we can do right now to help.'",
      "Offer simple, concrete choices to restore a sense of control: 'Would you prefer to step into the quiet room to talk, or take a five-minute break with some water?'",
      "Set clear, respectful boundaries if needed without threats: 'I want to help you, and I need us to keep our voices down so we can hear each other.' If violence is imminent, disengage immediately and call security or 911.",
    ],
  },
  {
    title: "Recognizing & Responding to Suicide Risk (988 Lifeline)",
    summary: "Asking directly about suicide does NOT plant the idea—it opens a life-saving door to help.",
    points: [
      "Warning signs of acute suicide risk include talking about wanting to die, feeling like a burden, unbearable pain, giving away prized possessions, saying goodbye, or researching methods.",
      "Ask directly and compassionately: 'Are you thinking about suicide?' or 'Are you having thoughts of hurting yourself?' Research confirms asking directly reduces distress and does not increase risk.",
      "If the person says yes: stay calm, listen without judgment, do NOT leave them alone, and remove or secure access to lethal means (sharp objects, medications, firearms) if safe to do so.",
      "Connect immediately to crisis support: call or text 988 (U.S. Suicide & Crisis Lifeline, free, confidential, 24/7) or text HOME to 741741 (Crisis Text Line); call 911 if there is an immediate, life-threatening emergency.",
      "Never promise to keep suicidal thoughts a secret—be transparent that you care about their safety and must involve crisis professionals or trusted support.",
      "After an acute crisis is handed off to professionals, check in on your own emotional well-being and debrief with a supervisor or EAP counselor.",
    ],
  },
  {
    title: "Panic Attacks, Acute Stress & Substance-Related Crises",
    summary: "Simple grounding techniques and calm presence help people through acute panic or overwhelming stress.",
    points: [
      "A panic attack involves sudden intense fear peaking within minutes, with symptoms like pounding heart, sweating, trembling, shortness of breath, chest tightness, or dizziness—it can mimic a heart attack, so if unsure or if cardiac risk factors exist, call 911.",
      "Support someone during a panic attack: stay calm, move to a quieter space if possible, reassure them ('You are safe right now; this feeling will pass'), and guide slow breathing (inhale 4 seconds, exhale 6 seconds).",
      "Use the 5-4-3-2-1 sensory grounding technique to anchor attention to the present: name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste.",
      "For suspected substance intoxication or withdrawal: avoid confrontation, monitor airway and breathing, and call 911 immediately for unresponsiveness, slow/absent breathing, seizures, or extreme agitation.",
      "For suspected opioid overdose (unresponsive, pinpoint pupils, slow/gasping breathing): call 911, administer naloxone (Narcan) if available, and provide CPR or rescue breathing as indicated.",
      "Provide SAMHSA's National Helpline (1-800-662-4357) for free, confidential 24/7 treatment referrals for substance use and mental health.",
    ],
  },
  {
    title: "Workplace Psychological Safety, EAP Resources & Responder Self-Care",
    summary: "Sustainable mental health support protects both employees in distress and the peers or managers who support them.",
    points: [
      "Psychological safety means team members feel safe to speak up, ask for help, admit mistakes, or take a mental health break without fear of ridicule or retaliation.",
      "Know your organization's Employee Assistance Program (EAP): EAPs typically provide free, confidential short-term counseling, crisis support, legal/financial referrals, and manager consultations.",
      "Reasonable accommodations under the ADA: employees with qualifying mental health conditions may request confidential workplace accommodations (such as flexible scheduling, quiet workspace, or modified break times) through HR.",
      "Prevent compassion fatigue and secondary trauma: set healthy emotional boundaries—you are a bridge to professional care, not a replacement for a licensed clinician.",
      "Practice post-incident decompression after helping someone in crisis: step away briefly, hydrate, debrief with a trusted peer or EAP specialist without sharing confidential details, and rest.",
      "Regularly check in on team workload, burnout indicators, and clear communication channels to build a resilient, supportive workplace culture.",
    ],
  },
];

const PEDIATRIC_CPR_QUESTIONS: Question[] = [
  { id: "ped1", topic: "Age Definitions", prompt: "Under ILCOR/AHA Pediatric Guidelines, how is a 'Child' defined for CPR?", options: ["Birth to 6 months", "1 year of age to the onset of puberty", "Under 18 years old", "5 to 12 years old only"], correctIndex: 1, explanation: "A child is defined as 1 year of age to puberty (signs of puberty include chest/underarm hair in males or breast development in females)." },
  { id: "ped2", topic: "EMS Activation", prompt: "You are alone and discover an unresponsive infant after an unwitnessed collapse. What should you do first?", options: ["Leave immediately to look for an AED", "Perform 2 minutes (5 cycles of 30:2) of CPR before leaving to call 911", "Give 5 abdominal thrusts", "Wait 5 minutes to see if the infant wakes up"], correctIndex: 1, explanation: "Unwitnessed pediatric arrests are usually asphyxial, so perform 2 minutes (5 cycles of 30:2) of CPR first before leaving to call 911." },
  { id: "ped3", topic: "Infant CPR", prompt: "What is the recommended chest compression depth for an infant (<1 year)?", options: ["0.5 inches (1.3 cm)", "About 1.5 inches (4 cm, or 1/3 AP chest diameter)", "2.5 inches (6.4 cm)", "3.0 inches (7.5 cm)"], correctIndex: 1, explanation: "Infant chest compressions should reach approximately 1.5 inches (4 cm), or one-third the anteroposterior chest diameter." },
  { id: "ped4", topic: "Infant CPR", prompt: "Which compression technique is preferred for 2-rescuer infant CPR?", options: ["One hand on the upper sternum", "Two-thumb encircling hands technique on the lower half of the sternum", "Two hands interlaced", "Fist compressions"], correctIndex: 1, explanation: "The two-thumb encircling hands technique provides superior perfusion and consistent depth when two rescuers are present." },
  { id: "ped5", topic: "Child CPR", prompt: "What is the compression-to-ventilation ratio for 2-rescuer child and infant CPR (without an advanced airway)?", options: ["30:2", "15:2", "5:1", "10:1"], correctIndex: 1, explanation: "Two-rescuer pediatric (child and infant) CPR uses a 15:2 compression-to-ventilation ratio." },
  { id: "ped6", topic: "Child CPR", prompt: "What is the recommended chest compression depth and rate for a child (1 year to puberty)?", options: ["1 inch at 80/min", "About 2 inches (5 cm, or 1/3 chest depth) at 100–120/min", "3 inches at 140/min", "1.5 inches at 60/min"], correctIndex: 1, explanation: "Child CPR requires ~2 inches (5 cm, or 1/3 AP chest diameter) at 100 to 120 compressions per minute." },
  { id: "ped7", topic: "Rescue Breathing", prompt: "How should you seal your mouth or mask when giving rescue breaths to an infant?", options: ["Cover only the infant's mouth and pinch the nose", "Cover both the infant's mouth and nose simultaneously", "Cover only the nose", "Give forceful 3-second breaths"], correctIndex: 1, explanation: "For an infant, cover both the mouth and nose simultaneously and deliver gentle 1-second breaths just until visible chest rise." },
  { id: "ped8", topic: "Pediatric AED", prompt: "If an AED arrives for a 3-year-old child but only adult pads are available (no pediatric pads/key), what should you do?", options: ["Do not use the AED", "Use the adult pads, placing them anterior-posterior (chest and back) if they would touch", "Cut the adult pads in half", "Wait for EMS to bring pediatric pads"], correctIndex: 1, explanation: "Never withhold defibrillation; if pediatric pads are unavailable, use adult pads placed anterior-posterior so they do not touch." },
  { id: "ped9", topic: "Infant Choking", prompt: "Why must you NEVER perform abdominal thrusts (Heimlich maneuver) on an infant under 1 year of age?", options: ["They are too hard to hold", "Abdominal thrusts can cause severe internal organ injury (liver/spleen rupture)", "Infants cannot choke on food", "Back slaps alone always work"], correctIndex: 1, explanation: "An infant's liver and spleen are relatively large and unprotected by the ribcage, making abdominal thrusts dangerous." },
  { id: "ped10", topic: "Infant Choking", prompt: "What is the correct sequence to relieve severe choking in a responsive infant?", options: ["5 abdominal thrusts and 5 back slaps", "5 firm back slaps (head lower than chest) alternating with 5 two-finger chest thrusts", "Blind finger sweep followed by rescue breaths", "Hold the infant upside down by the ankles"], correctIndex: 1, explanation: "Alternate 5 firm back slaps between the shoulder blades with 5 two-finger chest thrusts while supporting the head lower than the chest." },
  { id: "ped11", topic: "Choking CPR", prompt: "If a choking infant or child becomes unresponsive, what should you do before delivering each set of rescue breaths during CPR?", options: ["Perform a blind finger sweep every time", "Look inside the mouth and remove any visible solid object", "Skip rescue breaths completely", "Shake the child"], correctIndex: 1, explanation: "Look inside the mouth before giving breaths and remove only visible objects; never perform a blind finger sweep." },
  { id: "ped12", topic: "Pediatric Prevention", prompt: "Per AAP safe sleep guidelines, how should an infant be placed to sleep?", options: ["On their stomach on a soft pillow", "Alone, on their back, in a bare crib with a firm mattress", "On their side with a loose blanket", "In an adult bed between caregivers"], correctIndex: 1, explanation: "Safe sleep follows the ABCs: Alone, on their Back, in a bare Crib with a firm mattress." },
  { id: "ped13", topic: "Rescue Breathing", prompt: "An infant has a definite brachial pulse of 45 bpm and signs of poor perfusion despite oxygenation. What should you do?", options: ["Give rescue breaths only", "Begin chest compressions immediately", "Place in recovery position", "Wait 2 minutes and recheck"], correctIndex: 1, explanation: "If a pediatric patient has a pulse <60 bpm with signs of poor perfusion despite adequate oxygenation, start chest compressions immediately." },
];

const HIPAA_QUESTIONS: Question[] = [
  { id: "hip1", topic: "Scope & Entities", prompt: "Which federal agency enforces the HIPAA Privacy, Security, and Breach Notification Rules?", options: ["OSHA", "HHS Office for Civil Rights (OCR)", "FDA", "EEOC"], correctIndex: 1, explanation: "The U.S. Department of Health and Human Services (HHS) Office for Civil Rights (OCR) enforces HIPAA." },
  { id: "hip2", topic: "Business Associates", prompt: "What agreement must a Covered Entity execute with a third-party vendor (such as a cloud EHR or billing service) that handles PHI?", options: ["A Non-Compete Agreement", "A Business Associate Agreement (BAA)", "A Collective Bargaining Agreement", "An OSHA 300 Log"], correctIndex: 1, explanation: "Business Associates must sign a Business Associate Agreement (BAA) committing to safeguard PHI." },
  { id: "hip3", topic: "PHI & Identifiers", prompt: "How many specific HIPAA identifiers must be removed to create De-Identified health information under the Safe Harbor method?", options: ["5 identifiers", "10 identifiers", "18 identifiers", "25 identifiers"], correctIndex: 2, explanation: "Removing all 18 HIPAA identifiers (names, dates, SSN, MRN, etc.) creates de-identified data." },
  { id: "hip4", topic: "Privacy Rule", prompt: "Under the HIPAA Privacy Rule, when is written patient authorization NOT required to use or disclose PHI?", options: ["Selling PHI to a data broker", "Treatment, Payment, and Healthcare Operations (TPO)", "Posting patient stories on social media", "Marketing third-party products"], correctIndex: 1, explanation: "Covered Entities may use and disclose PHI for Treatment, Payment, and Healthcare Operations (TPO) without separate written authorization." },
  { id: "hip5", topic: "Minimum Necessary", prompt: "Which type of disclosure is exempt from the HIPAA Minimum Necessary Standard so clinical care is not delayed?", options: ["Billing inquiries", "Disclosures to or requests by a healthcare provider for Treatment", "HR employment verification", "Media inquiries"], correctIndex: 1, explanation: "Treatment disclosures between healthcare providers are exempt from the Minimum Necessary restriction." },
  { id: "hip6", topic: "Access & Snooping", prompt: "A coworker is admitted to your clinic. You are not involved in their care, but you open their chart to see if they are okay. Is this permitted?", options: ["Yes, if you care about them", "No—accessing any chart without a legitimate job-related need is a HIPAA violation", "Yes, if you don't tell anyone what you saw", "Yes, during lunch break"], correctIndex: 1, explanation: "Unauthorized 'snooping' in any patient's chart—including family, coworkers, or friends—is a serious HIPAA violation." },
  { id: "hip7", topic: "Security Rule", prompt: "Which three core security properties does the HIPAA Security Rule protect for ePHI?", options: ["Speed, Cost, and Design", "Confidentiality, Integrity, and Availability (CIA Triad)", "Marketing, Billing, and Scheduling", "Paper, Oral, and Fax"], correctIndex: 1, explanation: "The Security Rule requires administrative, physical, and technical safeguards to ensure Confidentiality, Integrity, and Availability of ePHI." },
  { id: "hip8", topic: "Technical Safeguards", prompt: "Why must every workforce member have a unique user ID and never share passwords?", options: ["To make IT tickets slower", "To ensure accountability and accurate audit logs of who accessed ePHI", "To save money on software licenses", "Only managers need unique IDs"], correctIndex: 1, explanation: "Unique user IDs are a required technical safeguard so audit logs accurately track individual access to ePHI." },
  { id: "hip9", topic: "Workplace Privacy", prompt: "What should you do with printed patient lab results or intake forms that are no longer needed?", options: ["Throw them in the regular office recycling bin", "Place them in a locked cross-cut shred bin", "Take them home to burn", "Leave them face-down on the breakroom table"], correctIndex: 1, explanation: "Paper PHI must be disposed of securely via locked cross-cut shredding or pulverizing—never regular trash or open recycling." },
  { id: "hip10", topic: "Social Media", prompt: "A nurse posts a photo on social media of a busy ER bay with no patient names visible, though a whiteboard with room numbers and diagnoses is readable in the background. Is this a HIPAA violation?", options: ["No, because no full name was typed", "Yes—identifiable clinical context or images of PHI without authorization violate HIPAA", "Only if a patient sees the post", "No, if the post is deleted after 24 hours"], correctIndex: 1, explanation: "Photos or details that can identify a patient—including whiteboards, monitors, or unique circumstances—violate HIPAA." },
  { id: "hip11", topic: "Breach Notification", prompt: "What is the maximum timeframe for a Covered Entity to notify affected individuals after discovering a breach of unsecured PHI?", options: ["7 days", "30 days", "Without unreasonable delay and no later than 60 calendar days", "1 year"], correctIndex: 2, explanation: "The Breach Notification Rule requires notifying affected individuals without unreasonable delay and within 60 calendar days of discovery." },
  { id: "hip12", topic: "Breach Safe Harbor", prompt: "A hospital laptop is stolen from a locked car, but the entire hard drive was properly encrypted per NIST standards and the key was not compromised. Is this generally a reportable HIPAA breach?", options: ["Yes, every stolen device is a breach", "No—properly encrypted ePHI falls under the HIPAA encryption safe harbor", "Only if the laptop was brand new", "Yes, unless it is recovered within 1 hour"], correctIndex: 1, explanation: "Properly encrypted ePHI is considered 'secured' under HIPAA, meaning a lost/stolen encrypted device is generally not a reportable breach." },
  { id: "hip13", topic: "Incident Response", prompt: "If you accidentally fax a patient's chart to the wrong number, what should you do first?", options: ["Ignore it and hope nobody notices", "Report the incident immediately to your Privacy/Security Officer and attempt to mitigate (contact recipient to destroy/return)", "Delete the fax log", "Wait until the annual audit"], correctIndex: 1, explanation: "Prompt internal reporting allows the Privacy Officer to mitigate the disclosure, perform a 4-factor risk assessment, and meet legal obligations." },
];

const MENTAL_HEALTH_QUESTIONS: Question[] = [
  { id: "mh1", topic: "Mental Health Literacy", prompt: "What is the primary goal of Mental Health First Aid in the workplace?", options: ["To diagnose clinical disorders", "To recognize distress early, offer non-judgmental support, and connect people to professional resources", "To replace licensed therapists", "To evaluate employee performance"], correctIndex: 1, explanation: "Mental Health First Aid bridges the gap to professional care through early recognition, empathetic listening, and resource connection." },
  { id: "mh2", topic: "Stigma & Language", prompt: "Which approach best reduces mental health stigma at work?", options: ["Telling distressed coworkers to 'tough it out'", "Using person-first, non-judgmental language and treating mental health with the same seriousness as physical health", "Avoiding any conversation about stress", "Labeling colleagues by suspected diagnoses"], correctIndex: 1, explanation: "Person-first language and treating mental health as legitimate health care reduce stigma and encourage help-seeking." },
  { id: "mh3", topic: "Active Listening", prompt: "When someone opens up about feeling overwhelmed, which response demonstrates non-judgmental active listening?", options: ["\"At least you still have a job—others have it worse.\"", "\"That sounds really heavy. I'm here to listen if you'd like to talk about it.\"", "\"You just need to smile more.\"", "\"I had the exact same problem and fixed it in a day.\""], correctIndex: 1, explanation: "Validating feelings without minimizing ('at least...') or rushing to fix builds trust and safety." },
  { id: "mh4", topic: "ALGEE Framework", prompt: "In the 5-step supportive action framework, what is the very first priority?", options: ["Assess for risk of suicide or self-harm", "Give advice on diet", "Schedule a team meeting", "Assign extra work to keep them busy"], correctIndex: 0, explanation: "Assessing for risk of suicide, self-harm, or immediate danger always comes first." },
  { id: "mh5", topic: "Suicide Prevention", prompt: "Does asking a distressed person directly, 'Are you thinking about suicide?' increase their risk of attempting suicide?", options: ["Yes, it plants the idea", "No—research shows asking directly reduces distress and opens a life-saving conversation", "Yes, unless you are a doctor", "Only if asked in person"], correctIndex: 1, explanation: "Asking directly and compassionately does not plant the idea; it relieves isolation and helps connect the person to crisis support." },
  { id: "mh6", topic: "Crisis Resources", prompt: "What is the free, confidential, 24/7 U.S. national number to call or text during a mental health or suicidal crisis?", options: ["311", "411", "988 (Suicide & Crisis Lifeline)", "811"], correctIndex: 2, explanation: "Calling or texting 988 connects anyone in the U.S. to the 988 Suicide & Crisis Lifeline 24/7." },
  { id: "mh7", topic: "Suicide Safety", prompt: "If a colleague tells you they are actively thinking about ending their life right now, what should you do?", options: ["Promise to keep it a secret", "Stay with them (do not leave them alone), involve 988 or 911/emergency support, and remove lethal means if safe", "Tell them to go home and sleep it off", "Wait until tomorrow to see how they feel"], correctIndex: 1, explanation: "Never promise secrecy about imminent self-harm; stay with the person and connect immediately with 988 or 911." },
  { id: "mh8", topic: "De-escalation", prompt: "During verbal de-escalation with an agitated person, how should you position yourself?", options: ["Stand inches from their face to show authority", "Maintain at least two arm's lengths of space, angle your body calmly, keep hands visible, and keep an exit unobstructed", "Cross your arms and point at them", "Block the doorway so they cannot leave"], correctIndex: 1, explanation: "Safe spacing, a non-confrontational angled stance, visible relaxed hands, and an open exit protect both parties." },
  { id: "mh9", topic: "De-escalation", prompt: "How should you adjust your voice when someone is yelling or highly agitated?", options: ["Yell louder to establish control", "Speak slowly, calmly, and at a slightly lower, steady volume", "Whisper so they cannot hear you", "Speak as fast as possible"], correctIndex: 1, explanation: "A calm, steady, lower-volume voice helps regulate arousal rather than escalating conflict." },
  { id: "mh10", topic: "Panic Attacks", prompt: "Which grounding technique helps anchor someone experiencing an acute panic attack?", options: ["Telling them to hold their breath for 30 seconds", "The 5-4-3-2-1 sensory grounding method and slow paced breathing (longer exhale)", "Asking them to run around the building", "Ignoring them completely"], correctIndex: 1, explanation: "Sensory grounding (5-4-3-2-1) and slow breathing with extended exhales help calm the nervous system." },
  { id: "mh11", topic: "Substance Crises", prompt: "What should you do if you find someone unresponsive with pinpoint pupils and slow or absent breathing?", options: ["Give them coffee", "Call 911, administer naloxone if available, and provide CPR or rescue breathing as indicated", "Put them in a cold shower", "Leave them to sober up"], correctIndex: 1, explanation: "Those are classic signs of opioid overdose; call 911, administer naloxone, and support breathing/circulation immediately." },
  { id: "mh12", topic: "Workplace Support", prompt: "What workplace benefit typically offers free, confidential short-term counseling and crisis referrals for employees?", options: ["Payroll Deduction Plan", "Employee Assistance Program (EAP)", "Workers' Compensation Board only", "OSHA 300A Log"], correctIndex: 1, explanation: "An Employee Assistance Program (EAP) provides confidential counseling, crisis support, and referrals at no cost to employees." },
  { id: "mh13", topic: "Self-Care", prompt: "Why is setting healthy boundaries and debriefing important for someone who helps a colleague through a crisis?", options: ["It prevents compassion fatigue and secondary trauma while keeping you effective", "It allows you to share confidential gossip", "It is only for HR directors", "It is not important"], correctIndex: 0, explanation: "Healthy boundaries and confidential debriefing prevent burnout and secondary traumatic stress." },
];

export const COURSES: Course[] = [
  {
    slug: "standard-cpr-aed",
    title: "Standard - CPR / AED",
    category: "CPR & Emergency",
    validYears: 2,
    standardRef: "ILCOR & AHA/ECC Guidelines",
    highlights: ["CPR - Adult / Pediatrics", "Automated External Defibrillator (AED)"],
    durationMins: 35,
    passPct: 85,
    lessons: CPR_LESSONS,
    questions: CPR_QUESTIONS,
  },
  {
    slug: "standard-first-aid",
    title: "Standard - First-Aid",
    category: "CPR & Emergency",
    validYears: 2,
    standardRef: "ILCOR, OSHA 29 CFR 1910.151 & AHA/ECC",
    highlights: ["Injury Prevention", "Universal Precautions"],
    durationMins: 35,
    passPct: 85,
    lessons: FIRST_AID_LESSONS,
    questions: FIRST_AID_QUESTIONS,
  },
  {
    slug: "cpr-aed-first-aid",
    title: "CPR / AED / First-Aid",
    category: "CPR & Emergency",
    featured: true,
    validYears: 2,
    standardRef: "ILCOR, OSHA 29 CFR 1910.151 & AHA/ECC",
    highlights: ["CPR - Adult / Pediatrics / First-Aid", "Automated External Defibrillator (AED)"],
    durationMins: 50,
    passPct: 85,
    lessons: [
      CPR_LESSONS[0],
      CPR_LESSONS[1],
      CPR_LESSONS[3],
      CPR_LESSONS[4],
      FIRST_AID_LESSONS[1],
      FIRST_AID_LESSONS[3],
    ],
    questions: [...CPR_QUESTIONS.slice(0, 7), ...FIRST_AID_QUESTIONS.slice(0, 7)],
  },
  {
    slug: "bloodborne-pathogens",
    title: "Bloodborne Pathogens",
    category: "Healthcare & BLS",
    validYears: 1,
    standardRef: "OSHA 29 CFR 1910.1030",
    highlights: ["Infectious Disease Control", "Best Practices / Precautions"],
    durationMins: 30,
    passPct: 85,
    lessons: BBP_LESSONS,
    questions: BBP_QUESTIONS,
  },
  {
    slug: "healthcare-cpr-aed",
    title: "Healthcare - CPR / AED",
    category: "Healthcare & BLS",
    validYears: 2,
    standardRef: "ILCOR & AHA/ECC Healthcare Guidelines",
    highlights: ["CPR - Adult / Pediatrics (Choking)", "Automated External Defibrillator (AED)"],
    durationMins: 45,
    passPct: 90,
    lessons: [
      CPR_LESSONS[0],
      CPR_LESSONS[1],
      CPR_LESSONS[4],
      ...HEALTHCARE_BLS_LESSONS,
    ],
    questions: [...CPR_QUESTIONS.slice(0, 6), ...BLS_EXTRA_QUESTIONS],
  },
  {
    slug: "basic-life-support",
    title: "Basic Life Support (BLS)",
    category: "Healthcare & BLS",
    featured: true,
    validYears: 2,
    standardRef: "ILCOR, OSHA & AHA/ECC BLS Guidelines",
    highlights: ["CPR - Adult / Pediatrics (Choking)", "AED / First-Aid"],
    durationMins: 55,
    passPct: 90,
    lessons: [
      CPR_LESSONS[1],
      CPR_LESSONS[4],
      ...HEALTHCARE_BLS_LESSONS,
      FIRST_AID_LESSONS[1],
    ],
    questions: [
      ...CPR_QUESTIONS.slice(0, 4),
      ...BLS_EXTRA_QUESTIONS,
      ...FIRST_AID_QUESTIONS.slice(0, 3),
    ],
  },
  {
    slug: "food-handler",
    title: "Food Handler Certification",
    category: "Food Safety",
    validYears: 2,
    standardRef: "FDA Food Code & ServSafe-Aligned Principles",
    highlights: ["Time & Temperature Control (TCS)", "Hygiene & Cross-Contamination"],
    durationMins: 40,
    passPct: 85,
    lessons: FOOD_HANDLER_LESSONS,
    questions: FOOD_QUESTIONS,
  },
  {
    slug: "food-manager",
    title: "Certified Food Protection Manager",
    category: "Food Safety",
    featured: true,
    validYears: 3,
    standardRef: "FDA Food Code & HACCP Principles",
    highlights: ["HACCP & Active Managerial Control", "Cooling, Receiving & Inspections"],
    durationMins: 60,
    passPct: 90,
    lessons: [
      FOOD_HANDLER_LESSONS[0],
      FOOD_HANDLER_LESSONS[2],
      FOOD_HANDLER_LESSONS[3],
      FOOD_HANDLER_LESSONS[4],
      ...FOOD_MANAGER_EXTRA_LESSONS,
    ],
    questions: [...FOOD_QUESTIONS.slice(0, 9), ...MANAGER_EXTRA_QUESTIONS],
  },
  {
    slug: "allergen-awareness",
    title: "Food Allergen Awareness",
    category: "Food Safety",
    validYears: 2,
    standardRef: "FALCPA & FASTER Act (Big 9 Allergens)",
    highlights: ["Big 9 Allergens & Anaphylaxis", "Kitchen Cross-Contact Prevention"],
    durationMins: 30,
    passPct: 85,
    lessons: ALLERGEN_LESSONS,
    questions: ALLERGEN_QUESTIONS,
  },
  {
    slug: "osha-workplace-safety",
    title: "OSHA Workplace Safety & HazCom",
    category: "Workplace & OSHA",
    validYears: 2,
    standardRef: "OSHA 29 CFR 1910.1200 & 1910.147",
    highlights: ["Safety Data Sheets (SDS) & PPE", "Lockout/Tagout & Safe Lifting"],
    durationMins: 40,
    passPct: 85,
    lessons: OSHA_SAFETY_LESSONS,
    questions: OSHA_QUESTIONS,
  },
  {
    slug: "fire-safety-evacuation",
    title: "Fire Safety & Emergency Evacuation",
    category: "Workplace & OSHA",
    validYears: 2,
    standardRef: "OSHA 29 CFR 1910.157 & NFPA 10",
    highlights: ["PASS Extinguisher Technique", "Fire Classes (A/B/C/D/K) & RACE"],
    durationMins: 30,
    passPct: 85,
    lessons: FIRE_SAFETY_LESSONS,
    questions: FIRE_QUESTIONS,
  },
  {
    slug: "harassment-prevention",
    title: "Respect & Harassment Prevention",
    category: "Workplace & OSHA",
    validYears: 2,
    standardRef: "EEOC Workplace Conduct Guidelines",
    highlights: ["Preventing Hostile Environments", "Bystander Action & Anti-Retaliation"],
    durationMins: 35,
    passPct: 85,
    lessons: HARASSMENT_LESSONS,
    questions: HARASSMENT_QUESTIONS,
  },
  {
    slug: "pediatric-cpr-infant-choking",
    title: "Pediatric CPR & Infant Choking",
    category: "CPR & Emergency",
    validYears: 2,
    standardRef: "ILCOR & AHA/ECC Pediatric Guidelines",
    highlights: ["Infant & Child CPR Mechanics", "Back Slaps, Chest Thrusts & Pediatric AED"],
    durationMins: 40,
    passPct: 85,
    lessons: PEDIATRIC_CPR_LESSONS,
    questions: PEDIATRIC_CPR_QUESTIONS,
  },
  {
    slug: "hipaa-privacy-security",
    title: "HIPAA Privacy & Security Essentials",
    category: "Healthcare & BLS",
    validYears: 1,
    standardRef: "HHS HIPAA Privacy & Security Rules (45 CFR Parts 160 & 164)",
    highlights: ["PHI, Minimum Necessary & TPO", "ePHI Safeguards & Breach Notification"],
    durationMins: 40,
    passPct: 85,
    lessons: HIPAA_LESSONS,
    questions: HIPAA_QUESTIONS,
  },
  {
    slug: "mental-health-first-aid",
    title: "Mental Health First Aid & De-escalation",
    category: "Workplace & OSHA",
    validYears: 2,
    standardRef: "SAMHSA & Workplace Crisis De-escalation Guidelines",
    highlights: ["Supportive Listening & 988 Crisis Care", "Verbal De-escalation & Psychological Safety"],
    durationMins: 40,
    passPct: 85,
    lessons: MENTAL_HEALTH_LESSONS,
    questions: MENTAL_HEALTH_QUESTIONS,
  },
];

export const COURSE_CATEGORIES: ("All" | CourseCategory)[] = [
  "All",
  "CPR & Emergency",
  "Healthcare & BLS",
  "Food Safety",
  "Workplace & OSHA",
];

export function getCourse(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}
