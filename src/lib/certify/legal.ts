export type LegalSubsection = {
  subheading: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalSection = {
  heading: string;
  body?: string[];
  list?: string[];
  subsections?: LegalSubsection[];
};

export type LegalDocument = {
  slug: string;
  title: string;
  eyebrow: string;
  updated: string;
  summary: string;
  sections: LegalSection[];
};

export const LEGAL_DOCUMENTS: Record<string, LegalDocument> = {
  terms: {
    slug: "terms",
    title: "Terms of Service",
    eyebrow: "Legal · Terms of Service",
    updated: "Effective December 2026",
    summary:
      "These Terms of Service govern your access to and use of OnboardOps Certify, including all free online courses, assessments, printable digital certificates, and cryptographic QR verification tools.",
    sections: [
      {
        heading: "1. Acceptance of Terms & Binding Agreement",
        body: [
          "By accessing, browsing, completing coursework on, or generating or verifying a certificate through OnboardOps Certify (the 'Platform'), you acknowledge that you have read, understood, and agree to be bound by these Terms of Service ('Terms').",
          "These Terms incorporate by reference our Privacy Policy, Educational & Certification Disclaimer, Acceptable Use Policy, and Cookie & Local Storage Notice. Together, these documents constitute a legally binding agreement between you and OnboardOps.",
        ],
        list: [
          "If you are accessing the Platform on behalf of an employer, organization, or educational institution, you represent that you have authority to bind that entity to these Terms.",
          "If you do not agree to every provision of these Terms and the incorporated policies, you must immediately discontinue use of the Platform and refrain from relying on any certificate generated through it.",
        ],
      },
      {
        heading: "2. Definitions",
        body: [
          "For clarity throughout these Terms and our accompanying legal documents, the following definitions apply:",
        ],
        list: [
          "'Platform' or 'OnboardOps Certify' refers to the public web application, course modules, assessments, PDF certificate generator, and /certify/verify endpoint operated by OnboardOps.",
          "'Learner' or 'User' refers to any individual who accesses course content, takes an examination, or generates a certificate.",
          "'Verifier' refers to any employer, compliance officer, licensing official, or third party who inspects a certificate or validates a token via QR code or /certify/verify.",
          "'Certificate' refers to the printable digital PDF credential generated upon passing an examination with a score of 80% or higher.",
          "'Verification Token' refers to the self-contained, HMAC-SHA256 cryptographically signed payload embedded in the certificate's QR code and verification URL.",
        ],
      },
      {
        heading: "3. Free Service & Digital-Only Certificate Model",
        body: [
          "OnboardOps Certify provides free, open-access online cognitive safety and compliance training courses and examinations. No tuition, exam fee, subscription, or payment method is required to study, test, or generate a digital certificate.",
          "Upon achieving a passing score of 80% or higher on a course examination, you may generate and print or save a digital PDF certificate at no charge.",
        ],
        subsections: [
          {
            subheading: "3.1 Digital-Only Fulfillment",
            paragraphs: [
              "OnboardOps Certify does not manufacture, print, laminate, or mail physical wallet cards, embossed certificates, or paper transcripts. Learners are responsible for downloading, saving, or printing their own PDF certificates immediately upon issuance.",
            ],
          },
          {
            subheading: "3.2 No Account Requirement",
            paragraphs: [
              "Because the Platform operates without user accounts or a central certificate database, OnboardOps cannot look up, retrieve, or re-issue lost PDFs or verification links on your behalf. If you lose your PDF or verification URL, you must retake the assessment to generate a new certificate.",
            ],
          },
        ],
      },
      {
        heading: "4. User Representations & Accuracy of Information",
        body: [
          "The credibility of workplace safety training depends on accurate learner identification. By generating a certificate, you represent and warrant that:",
        ],
        list: [
          "You have personally completed the course examination without unauthorized assistance, automated scripts, or proxy test-takers.",
          "The recipient name you enter (up to 80 characters) is your true, current legal name or the exact legal name you use for employment verification.",
          "You will not generate certificates under false, fictitious, misleading, or third-party names without explicit legal authorization.",
        ],
      },
      {
        heading: "5. Cryptographic Certificate Issuance & Stateless Verification",
        body: [
          "Certificates issued by OnboardOps Certify are assigned a unique Certificate ID in the format OOC-YYYYMMDD-XXXXXX and carry a self-contained Verification Token.",
        ],
        subsections: [
          {
            subheading: "5.1 Cryptographic Signature Mechanism",
            paragraphs: [
              "When a certificate is issued, the Platform encodes the certificate payload (Certificate ID, recipient name, course identifier, issuance timestamp, and expiration timestamp) in base64url format and signs it using an HMAC-SHA256 cryptographic signature.",
            ],
          },
          {
            subheading: "5.2 Zero-Database Verification",
            paragraphs: [
              "When a Verifier scans the QR code or submits a token at /certify/verify, the server validates the HMAC-SHA256 signature using a timing-safe comparison and checks whether the expiration timestamp has passed. Because verification is stateless and relies on no central database, any modification to the payload invalidates the signature immediately.",
            ],
          },
        ],
      },
      {
        heading: "6. Intellectual Property & Limited License",
        body: [
          "All course curricula, instructional text, clinical or regulatory summaries, examination questions, interface designs, graphics, and cryptographic verification software on the Platform are the intellectual property of OnboardOps or its licensors and are protected by copyright and applicable laws.",
        ],
        list: [
          "Permitted Use: You are granted a limited, non-exclusive, non-transferable, revocable license to access the Platform for personal educational use and to print, store, and share your earned Certificates with employers or verifiers.",
          "Prohibited Use: You may not copy, republish, redistribute, frame, mirror, sell, or create derivative commercial courses from our instructional text, exam banks, or UI without prior written consent from OnboardOps.",
        ],
      },
      {
        heading: "7. Educational Scope & Regulatory Acceptance Boundaries",
        body: [
          "Courses on OnboardOps Certify provide cognitive, knowledge-based instruction only. They do not include in-person, instructor-led hands-on skills evaluations (such as manikin chest compressions, live AED pad placement, or physical fire extinguisher discharge).",
          "While curricula align with published standards from ILCOR, AHA/ECC, OSHA (29 CFR Part 1910), the FDA Food Code, HACCP, and FALCPA/FASTER Act, OnboardOps Certify is an independent educational platform. Acceptance of an online-only certificate is determined solely by your employer, school, licensing board, or local authority having jurisdiction (AHJ). See our Educational & Certification Disclaimer for full scope boundaries.",
        ],
      },
      {
        heading: "8. Disclaimer of Warranties",
        body: [
          "TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, ONBOARDOPS CERTIFY AND ALL COURSES, EXAMS, CERTIFICATES, AND VERIFICATION TOOLS ARE PROVIDED ON AN 'AS IS' AND 'AS AVAILABLE' BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR STATUTORY.",
        ],
        list: [
          "OnboardOps expressly disclaims all implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement.",
          "OnboardOps does not warrant that the Platform will be uninterrupted, error-free, or free of harmful components, or that any certificate will be accepted by any specific employer, regulatory agency, or licensing board.",
        ],
      },
      {
        heading: "9. Limitation of Liability & Indemnification",
        body: [
          "TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL ONBOARDOPS, ITS AFFILIATES, OFFICERS, CONTRIBUTORS, OR LICENSORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES—INCLUDING LOSS OF EMPLOYMENT, REGULATORY FINES, BUSINESS INTERRUPTION, PERSONAL INJURY, OR DATA LOSS—ARISING OUT OF OR RELATED TO YOUR USE OF THE PLATFORM OR ANY THIRD PARTY'S RELIANCE ON A CERTIFICATE.",
          "Because the Platform is provided free of charge, OnboardOps's total aggregate liability for any claim arising under these Terms shall not exceed one hundred U.S. dollars ($100.00).",
          "You agree to indemnify, defend, and hold harmless OnboardOps from any claims, liabilities, damages, or expenses (including reasonable attorneys' fees) arising from your violation of these Terms, your misrepresentation of a certificate, or your unauthorized alteration of any Verification Token.",
        ],
      },
      {
        heading: "10. Modifications, Governing Law & General Provisions",
        subsections: [
          {
            subheading: "10.1 Changes to Terms",
            paragraphs: [
              "OnboardOps may update these Terms at any time by posting the revised version with an updated effective date. Continued use of the Platform after changes take effect constitutes acceptance of the revised Terms.",
            ],
          },
          {
            subheading: "10.2 Governing Law & Venue",
            paragraphs: [
              "These Terms and any dispute arising out of or relating to the Platform shall be governed by and construed in accordance with the laws of the State of Delaware and applicable United States federal law, without regard to conflict-of-law principles.",
            ],
          },
          {
            subheading: "10.3 Severability & Contact",
            paragraphs: [
              "If any provision of these Terms is held invalid or unenforceable, the remaining provisions shall remain in full force and effect. For questions regarding these Terms or enterprise compliance management, visit OnboardOps.org.",
            ],
          },
        ],
      },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    eyebrow: "Legal · Privacy Policy",
    updated: "Effective December 2026",
    summary:
      "OnboardOps Certify is engineered around a zero-database privacy architecture. We collect and process only the bare minimum data needed to sign and verify your digital certificate in real time.",
    sections: [
      {
        heading: "1. Zero-Database Privacy Architecture",
        body: [
          "Unlike traditional learning management systems that build permanent profiles of learners, store exam histories, and track credentials in centralized databases, OnboardOps Certify is designed with strict data minimization and stateless verification.",
          "We do not maintain a user database, a learner directory, an exam-score archive, or a central registry of issued certificates.",
        ],
        list: [
          "No account registration, username, or password is required.",
          "No email address, phone number, home address, or date of birth is collected.",
          "No Social Security numbers, government IDs, or payment card details are ever requested.",
        ],
      },
      {
        heading: "2. Definitions",
        list: [
          "'Certificate Payload' means the structured JSON data embedded inside a certificate token: Certificate ID (OOC-YYYYMMDD-XXXXXX), recipient name, course slug, issuance date, and expiration date.",
          "'Verification Token' means the base64url-encoded Certificate Payload paired with its HMAC-SHA256 signature.",
          "'On-Device Storage' means browser localStorage or sessionStorage retained exclusively on your own device.",
          "'Infrastructure Logs' means transient HTTP request metadata processed by our hosting provider for security and uptime.",
        ],
      },
      {
        heading: "3. Information You Provide at Certificate Issuance",
        body: [
          "When you pass an exam and request a certificate, you enter a recipient name (trimmed to a maximum of 80 characters) to be displayed on the PDF.",
          "Your browser submits the recipient name and course identifier to our issuance endpoint solely to compute the Certificate ID, timestamps, and HMAC-SHA256 cryptographic signature. Once the signed token is returned to your browser, the server does not retain a copy of your name or certificate in any database.",
        ],
      },
      {
        heading: "4. Self-Contained Verification Tokens & Public Visibility",
        body: [
          "Your certificate's QR code and verification URL contain the complete, self-contained Verification Token. When you share your PDF certificate or verification link with an employer or verifier, anyone who scans the QR code or visits /certify/verify with that token can view:",
        ],
        list: [
          "The recipient name exactly as you entered it.",
          "The course title and regulatory/guideline alignment summary.",
          "The Certificate ID, issuance date, expiration date, and active/expired status.",
        ],
        subsections: [
          {
            subheading: "4.1 Sharing Responsibility",
            paragraphs: [
              "Because the token itself carries the signed payload, you control who sees your certificate by controlling who receives your PDF or verification URL. Treat your verification link as you would a physical copy of a credential.",
            ],
          },
        ],
      },
      {
        heading: "5. On-Device Course & Exam Progress",
        body: [
          "Any module completion markers or in-progress exam selections are stored strictly on your own device using browser storage (see our Cookie & Local Storage Notice). This progress is never synced to an OnboardOps user profile or transmitted to third-party analytics platforms.",
        ],
      },
      {
        heading: "6. Automated Infrastructure & Security Logs",
        body: [
          "Like virtually all web services, our hosting and edge-network infrastructure automatically processes standard technical request metadata when your browser loads pages or calls verification endpoints.",
        ],
        list: [
          "Processed fields may include IP address, browser user agent, requested URL path, HTTP status code, and timestamp.",
          "Purpose: These logs are used strictly for DDoS mitigation, rate limiting, abuse prevention, and diagnosing service outages.",
          "Retention: Infrastructure logs are ephemeral and automatically purged on our hosting provider's standard short-term rotation schedule.",
        ],
      },
      {
        heading: "7. No Sale of Data & No Behavioral Advertising",
        body: [
          "OnboardOps Certify does not sell, rent, lease, or trade personal information to third parties. We do not embed third-party advertising networks, cross-site tracking pixels, retargeting tags, or data-broker SDKs.",
        ],
      },
      {
        heading: "8. External Links & OnboardOps.org",
        body: [
          "OnboardOps Certify includes links to OnboardOps.org for employers seeking centralized team compliance tracking, roster management, and audit logs. If you navigate to OnboardOps.org or any external reference website (such as OSHA, AHA, or FDA resources), that site's own privacy policy and terms govern your interaction.",
        ],
      },
      {
        heading: "9. Data Security, Retention & Privacy Rights",
        subsections: [
          {
            subheading: "9.1 Cryptographic Key Protection",
            paragraphs: [
              "Server-side HMAC-SHA256 signing keys are stored in protected environment configuration and are never exposed to client browsers. Verification uses constant-time comparison (timingSafeEqual) to prevent timing side-channel attacks.",
            ],
          },
          {
            subheading: "9.2 Stateless Deletion Limitations",
            paragraphs: [
              "Under privacy frameworks such as GDPR or CCPA/CPRA, users generally have rights to access, correct, or delete personal data held by a controller. Because OnboardOps Certify stores zero learner records in any database, there is no server-side profile to export or erase. However, OnboardOps cannot remotely delete PDFs or Verification Tokens that you have already downloaded or shared with third parties.",
            ],
          },
        ],
      },
      {
        heading: "10. Children's Privacy & Policy Updates",
        body: [
          "OnboardOps Certify is designed for workplace learners, students, and adults seeking safety education. We do not knowingly collect personal information from children under 13 (or under 16 where required by local law) without parental or institutional supervision.",
          "We may revise this Privacy Policy to reflect technical or legal updates. Questions regarding privacy practices may be directed through OnboardOps.org.",
        ],
      },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    title: "Educational & Certification Disclaimer",
    eyebrow: "Legal · Certification Disclaimer",
    updated: "Effective December 2026",
    summary:
      "Important scope boundaries: OnboardOps Certify provides online cognitive training only, includes no hands-on skills evaluation, does not constitute medical or legal advice, and is not affiliated with AHA, ILCOR, OSHA, or the FDA.",
    sections: [
      {
        heading: "1. Mandatory Notice Prior to Participation",
        body: [
          "Please read this Educational & Certification Disclaimer carefully before enrolling in any course, completing an examination, or presenting an OnboardOps Certify PDF certificate to an employer, school, licensing authority, or regulatory inspector.",
        ],
      },
      {
        heading: "2. Online Cognitive Training Only — No Hands-On Skills Evaluation",
        body: [
          "All courses on OnboardOps Certify deliver cognitive, knowledge-based instruction exclusively through digital text and online assessments.",
        ],
        list: [
          "Courses do NOT include an in-person, instructor-led hands-on skills check.",
          "Learners are NOT evaluated on physical manikin chest compressions, rescue breathing, live AED pad placement, physical bleeding-control bandaging, or live portable fire extinguisher discharge.",
          "Where a job role, clinical credential, or statute requires demonstrated psychomotor proficiency, an online-only cognitive certificate is not a substitute for an in-person skills evaluation.",
        ],
      },
      {
        heading: "3. Resuscitation & Emergency Care Boundaries (ILCOR & AHA/ECC)",
        body: [
          "Our CPR, AED, Basic Life Support (BLS), and First Aid curricula are structured around published resuscitation science from the International Liaison Committee on Resuscitation (ILCOR) and the American Heart Association / Emergency Cardiovascular Care (AHA/ECC) guidelines (including compression depth, rate, recoil, 30:2 ratios, and Chains of Survival).",
          "However, OnboardOps Certify is not an AHA Training Center and does not issue official AHA eCards or Red Cross certifications. Healthcare facilities, clinical rotations, and EMS agencies frequently mandate an in-person AHA BLS Provider or Heartsaver skills session.",
        ],
      },
      {
        heading: "4. Workplace Safety Boundaries (OSHA 29 CFR Part 1910)",
        body: [
          "Our occupational safety courses align with federal Occupational Safety and Health Administration (OSHA) standards under 29 CFR Part 1910, including:",
        ],
        list: [
          "29 CFR 1910.1030 — Bloodborne Pathogens (universal precautions, Exposure Control Plans, PPE, Hepatitis B awareness, post-exposure steps).",
          "29 CFR 1910.151 — Medical Services & First Aid (workplace first-aid readiness and emergency response).",
          "29 CFR 1910.1200 — Hazard Communication / GHS (pictograms, signal words, container labels, 16-section Safety Data Sheets).",
          "29 CFR 1910.147 — Control of Hazardous Energy / Lockout-Tagout (energy-isolating devices, authorized vs. affected roles, zero-energy verification).",
          "29 CFR 1910.157 — Portable Fire Extinguishers (fire classes A/B/C/D/K, PASS technique, incipient-stage limits).",
        ],
        subsections: [
          {
            subheading: "4.1 Employer Site-Specific Obligations",
            paragraphs: [
              "OSHA standards generally require employers to provide site-specific training (such as facility-specific Exposure Control Plans, chemical inventories/SDS locations, machine-specific LOTO energy control procedures, and workplace evacuation routes) plus interactive Q&A with a qualified person. Online coursework on OnboardOps Certify covers general cognitive principles and does not replace employer-specific onboarding.",
            ],
          },
        ],
      },
      {
        heading: "5. Food Protection & Allergen Boundaries (FDA Food Code, HACCP & FALCPA)",
        body: [
          "Our food safety and allergen modules align with the U.S. Food and Drug Administration (FDA) Food Code, Hazard Analysis Critical Control Point (HACCP) principles, and federal allergen laws (FALCPA and the FASTER Act covering the Big 9 major allergens: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans, and sesame).",
          "Many U.S. states, counties, and municipalities require food handlers or food protection managers to obtain credentials from specifically accredited or state-approved examination providers (such as ANSI-ANAB accredited programs). You must verify local health department rules before relying on this certificate for statutory food-handler licensing.",
        ],
      },
      {
        heading: "6. No Affiliation, Sponsorship, or Endorsement",
        body: [
          "OnboardOps Certify is a completely independent educational platform. It is not affiliated with, sponsored by, accredited by, or endorsed by ILCOR, the American Heart Association (AHA), the American Red Cross, OSHA, the U.S. Department of Labor, the FDA, or any state or local health or licensing agency.",
          "References to regulatory citations and published scientific guidelines are strictly for educational alignment and transparency.",
        ],
      },
      {
        heading: "7. Employer & Regulatory Acceptance Responsibility",
        body: [
          "Acceptance of an OnboardOps Certify certificate varies by employer, industry, insurer, school, and jurisdiction. You are solely responsible for confirming with your employer, HR department, clinical coordinator, licensing board, or local health inspector whether an online cognitive certificate satisfies their specific compliance or onboarding requirements.",
        ],
      },
      {
        heading: "8. Not Medical, Legal, or Safety Consulting Advice",
        body: [
          "All instructional content on OnboardOps Certify is provided for general educational purposes only and does not constitute medical advice, clinical diagnosis, legal counsel, or professional occupational safety consulting.",
          "In any real-world medical, cardiac, choking, trauma, chemical, or fire emergency, immediately activate your local emergency response system (such as dialing 911 in the United States) and follow directions from qualified emergency dispatchers and medical professionals.",
        ],
      },
      {
        heading: "9. Limitation of Reliance",
        body: [
          "OnboardOps makes no guarantee regarding workplace outcomes, inspection results, or clinical performance. Use of the Platform and reliance on any educational material or certificate are at your own risk and remain subject to the Warranty Disclaimers and Limitations of Liability in our Terms of Service.",
        ],
      },
    ],
  },
  "acceptable-use": {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    eyebrow: "Legal · Acceptable Use Policy",
    updated: "Effective December 2026",
    summary:
      "This Acceptable Use Policy defines permitted and prohibited conduct on OnboardOps Certify to safeguard the integrity of our training, assessments, and cryptographic verification system.",
    sections: [
      {
        heading: "1. Purpose & Scope",
        body: [
          "OnboardOps Certify provides free, verifiable safety education. To ensure that employers and verifiers can trust certificates validated through /certify/verify, all Learners, Verifiers, and visitors must comply with this Acceptable Use Policy ('AUP').",
        ],
      },
      {
        heading: "2. Definitions",
        list: [
          "'Tampering' means any unauthorized modification of a PDF certificate, Certificate ID, QR code, URL parameter, or Verification Token.",
          "'Automated Abuse' means using bots, scripts, headless browsers, or scrapers to complete exams, harvest questions, or flood issuance/verification endpoints.",
          "'Misrepresentation' means presenting an OnboardOps Certify credential as something it is not, including claiming it is an in-person hands-on credential or an official AHA/OSHA/FDA government license.",
        ],
      },
      {
        heading: "3. Certificate & Cryptographic Integrity",
        body: [
          "You must respect the cryptographic and factual integrity of every issued credential. Specifically, you may NOT:",
        ],
        list: [
          "Alter, edit, forge, backdate, or extend the expiration date of any OnboardOps Certify PDF certificate.",
          "Modify a Certificate ID (OOC-YYYYMMDD-XXXXXX), QR code, or Verification Token payload.",
          "Attempt to forge an HMAC-SHA256 signature or distribute modified verification URLs that fail or spoof /certify/verify checks.",
        ],
      },
      {
        heading: "4. Assessment & Examination Integrity",
        body: [
          "Certificates signify that the named individual passed the course examination with a score of 80% or higher. You may NOT:",
        ],
        list: [
          "Use automated scripts, bots, or browser extensions to bypass course modules or auto-submit exam answers.",
          "Complete an examination on behalf of another person or generate a certificate for someone who did not personally pass the assessment.",
          "Systematically harvest, scrape, or republish exam questions and answer keys.",
        ],
      },
      {
        heading: "5. Prohibited Misrepresentation & Impersonation",
        body: [
          "You may not misrepresent the nature, issuer, or scope of an OnboardOps Certify certificate:",
        ],
        list: [
          "Do not claim or imply that an OnboardOps Certify certificate includes in-person hands-on skills testing when it does not.",
          "Do not represent that a certificate was issued by the American Heart Association (AHA), OSHA, the FDA, the American Red Cross, or any government agency.",
          "Do not impersonate another individual, employer, or regulatory official when generating or verifying certificates.",
        ],
      },
      {
        heading: "6. System, API & Network Security",
        body: [
          "You are prohibited from interfering with the security, availability, or performance of the Platform:",
        ],
        list: [
          "Do not probe, scan, fuzz, or test the vulnerability of the Platform or its /api/certify/issue and /certify/verify endpoints without prior written authorization.",
          "Do not attempt to extract, brute-force, or reverse-engineer server-side HMAC signing keys.",
          "Do not launch denial-of-service (DoS/DDoS) attacks, excessive automated polling, or high-volume scraping against any Platform route.",
        ],
      },
      {
        heading: "7. Permitted Employer & Verifier Use",
        body: [
          "Employers, HR teams, clinical coordinators, and inspectors are expressly permitted and encouraged to:",
        ],
        list: [
          "Scan certificate QR codes or enter Verification Tokens at /certify/verify to confirm authenticity and expiration status.",
          "Direct job applicants or employees to OnboardOps Certify for free cognitive onboarding or refresher training.",
          "Use OnboardOps.org if they require centralized employer dashboards, roster tracking, or audit records.",
        ],
      },
      {
        heading: "8. Enforcement & Remedies",
        body: [
          "OnboardOps reserves the right to implement technical rate limiting, IP blocking, or access restrictions against any user or automated client violating this AUP. Because altered Verification Tokens automatically fail HMAC-SHA256 signature verification, forged credentials will display as invalid on /certify/verify.",
          "Serious violations involving fraud, forgery, or unauthorized system intrusion may be reported to affected employers or law enforcement authorities and may result in civil or criminal liability under applicable laws, including the U.S. Computer Fraud and Abuse Act (CFAA).",
        ],
      },
      {
        heading: "9. Reporting Abuse & Governing Law",
        body: [
          "If you suspect certificate forgery, exam-bank scraping, or a security vulnerability on OnboardOps Certify, please report it promptly through OnboardOps.org. This AUP is governed by the same governing law and dispute provisions set forth in our Terms of Service.",
        ],
      },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie & Local Storage Notice",
    eyebrow: "Legal · Cookies & Storage",
    updated: "Effective December 2026",
    summary:
      "OnboardOps Certify uses minimal on-device browser storage solely to preserve your course progress and UI state—with zero advertising cookies, zero behavioral profiling, and zero central database tracking.",
    sections: [
      {
        heading: "1. Privacy-First Storage Philosophy",
        body: [
          "OnboardOps Certify is built to respect your privacy by default. Because we operate without user accounts or a centralized learner database, we do not use tracking cookies to follow you across the web or build behavioral profiles.",
        ],
      },
      {
        heading: "2. Definitions: Cookies vs. Local & Session Storage",
        list: [
          "'Cookies' are small text files stored by your browser and optionally sent back to a server with HTTP requests.",
          "'localStorage' is persistent client-side browser storage that remains on your device across tabs and browser restarts until cleared.",
          "'sessionStorage' is temporary client-side storage that is automatically cleared when you close your browser tab or window.",
        ],
      },
      {
        heading: "3. Strictly Essential Browser Storage",
        body: [
          "We may use strictly essential localStorage or sessionStorage on your device for core functional purposes only:",
        ],
        list: [
          "Remembering which course modules you have read during your study session.",
          "Preserving your in-progress examination selections so an accidental page refresh does not erase your work.",
          "Storing basic interface or display preferences.",
        ],
      },
      {
        heading: "4. Zero-Database Architecture & On-Device State",
        body: [
          "Keeping progress in your own browser storage aligns with our zero-database privacy guarantee: your module progress stays on your hardware rather than sitting in a remote database.",
          "Once you pass an exam and generate a certificate, the signed Verification Token is embedded directly into your PDF and verification URL—not stored in a server-side session cookie.",
        ],
      },
      {
        heading: "5. Absence of Advertising & Third-Party Trackers",
        body: [
          "OnboardOps Certify does NOT use:",
        ],
        list: [
          "Third-party behavioral advertising or retargeting cookies.",
          "Social media tracking pixels or cross-site identity graphs.",
          "Data-broker analytics scripts that sell or share your browsing activity.",
        ],
      },
      {
        heading: "6. Infrastructure & Security Mechanisms",
        body: [
          "Our hosting or edge network provider may occasionally set a strictly necessary, short-lived technical cookie or security token solely to distinguish legitimate human traffic from automated DDoS attacks or to maintain network routing stability. Such mechanisms are never used for marketing or profiling.",
        ],
      },
      {
        heading: "7. Managing & Clearing Browser Storage",
        body: [
          "You have full control over cookies, localStorage, and sessionStorage through your browser settings (typically under Privacy & Security or Site Settings in Chrome, Firefox, Safari, and Edge).",
        ],
        subsections: [
          {
            subheading: "7.1 Impact of Clearing Storage",
            paragraphs: [
              "Clearing site data or localStorage in your browser will reset any unsaved, in-progress course or exam state. However, any PDF certificate you have already downloaded or verification URL you have saved will continue to work normally on /certify/verify, because verification is stateless and does not depend on browser storage.",
            ],
          },
        ],
      },
      {
        heading: "8. Do Not Track (DNT) & Global Privacy Control (GPC)",
        body: [
          "Because OnboardOps Certify does not engage in cross-site tracking, targeted advertising, or data sales, your privacy is protected regardless of whether your browser transmits a Do Not Track (DNT) or Global Privacy Control (GPC) signal.",
        ],
      },
      {
        heading: "9. Updates to This Notice & Contact",
        body: [
          "If we introduce new features that materially change how browser storage or cookies are used, we will update this notice and its effective date. For questions, visit OnboardOps.org.",
        ],
      },
    ],
  },
};

export function getLegalDocument(slug: string): LegalDocument | undefined {
  return LEGAL_DOCUMENTS[slug];
}
