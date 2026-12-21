import { prisma } from "./prisma";
import { EMAIL_IMAGES } from "./email-assets";
import { buildEmail } from "./email-template";
import { emailOptedOut } from "./notify-prefs";
import { REPLY_URL_MARK, applyReplyLink, createReplyLink, wantsReplyLink } from "./email-reply";

const appUrl = () => (process.env.APP_URL || "https://onboardops.org").trim().replace(/^["']+|["']+$/g, "").replace(/\/$/, "");

const FORCED_FROM_EMAIL = "notifications@onboardops.org";

export type SendOpts = { kind?: string; workspaceId?: string | null; workspaceName?: string | null; html?: string; replyTo?: string; headers?: Record<string, string> };

async function resolveFromHeader(opts: SendOpts): Promise<string> {
  let wsName = opts.workspaceName?.trim();
  if (!wsName && opts.workspaceId) {
    const ws = await prisma.workspace.findUnique({ where: { id: opts.workspaceId }, select: { name: true } }).catch(() => null);
    wsName = ws?.name?.trim();
  }
  const cleanName = wsName ? `${wsName.replace(/[<>"]/g, "").trim()} via OnboardOps` : "OnboardOps";
  return `${cleanName} <${FORCED_FROM_EMAIL}>`;
}

/**
 * Best-effort send. Never throws. Every attempt is recorded in EmailLog.
 * Always forces notifications@onboardops.org as the sender address.
 */
export async function sendEmail(to: string, subject: string, text: string, opts: SendOpts = {}): Promise<{ ok: boolean; error?: string }> {
  if (text.includes(REPLY_URL_MARK) || (opts.html && opts.html.includes(REPLY_URL_MARK))) {
    const url = wantsReplyLink(opts.kind, subject) ? await createReplyLink(to, subject, opts.kind ?? "", opts.workspaceId) : null;
    const done = applyReplyLink({ html: opts.html, text }, url);
    text = done.text;
    opts = { ...opts, html: done.html };
  }
  const redirect = process.env.EMAIL_REDIRECT_TO?.trim().replace(/^["']+|["']+$/g, "").trim();
  const realTo = redirect || to;
  const finalSubject = redirect ? `[to: ${to}] ${subject}` : subject;
  const finalText = redirect ? `(Test mode: this message was meant for ${to}.)\n\n${text}` : text;
  const finalHtml = opts.html && redirect ? opts.html.replace(/(<body[^>]*>)/i, `$1<div style="background:#fef3c7;color:#78350f;font:12px Arial,sans-serif;padding:8px 12px;text-align:center">Test mode: this message was meant for ${to.replace(/</g, "&lt;")}</div>`) : opts.html;
  const log = (status: "SENT" | "FAILED" | "SKIPPED", error?: string, providerId?: string) =>
    prisma.emailLog.create({ data: { to: realTo, redirectedFrom: redirect ? to : null, subject: finalSubject, kind: opts.kind ?? "", status, error: error?.slice(0, 500), providerId, workspaceId: opts.workspaceId ?? null } }).catch(() => {});

  if (opts.kind) {
    const u = await prisma.user.findFirst({ where: { OR: [{ email: to.toLowerCase() }, { extraEmails: { some: { email: to.toLowerCase() } } }] }, select: { emailPrefs: true } }).catch(() => null);
    if (u && emailOptedOut(u.emailPrefs, opts.kind)) { await log("SKIPPED", "Recipient turned this email type off"); return { ok: false, error: "Recipient opted out" }; }
  }
  const key = process.env.RESEND_API_KEY?.trim().replace(/^["']+|["']+$/g, "").trim();
  if (!key) { await log("SKIPPED", "RESEND_API_KEY not set"); return { ok: false, error: "RESEND_API_KEY not set" }; }
  try {
    const fromHeader = await resolveFromHeader(opts);
    const cids = finalHtml ? Array.from(new Set(Array.from(finalHtml.matchAll(/cid:([a-z-]+)/g)).map((m) => m[1]))).filter((id) => EMAIL_IMAGES[id]) : [];
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: fromHeader,
        to: [realTo],
        subject: finalSubject,
        text: finalText,
        ...(opts.headers ? { headers: opts.headers } : {}),
        ...(opts.replyTo || (opts.kind === "support-reply" && process.env.SUPPORT_REPLY_TO?.trim()) ? { reply_to: opts.replyTo || process.env.SUPPORT_REPLY_TO!.trim() } : {}),
        ...(finalHtml ? { html: finalHtml } : {}),
        ...(cids.length ? { attachments: cids.map((id) => ({ filename: `${id}.png`, content: EMAIL_IMAGES[id], content_type: "image/png", content_id: id })) } : {}),
      }),
      signal: AbortSignal.timeout(20000),
    });
    const json = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok) { const msg = json.message ?? `Resend responded ${res.status}`; await log("FAILED", msg); return { ok: false, error: msg }; }
    await log("SENT", undefined, json.id);
    return { ok: true };
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Email failed";
    await log("FAILED", msg);
    return { ok: false, error: msg };
  }
}

const mail = (subject: string, spec: Parameters<typeof buildEmail>[0]) => ({ subject, ...buildEmail(spec) });
const portal = () => `${appUrl()}/app/my-portal`;
const sev = (s: string) => s.replace(/_/g, " ").toLowerCase();

export const emails = {
  verifyAdditional: (name: string, address: string, url: string) =>
    mail("Confirm this email address for OnboardOps", { icon: "verify", preheader: `Confirm ${address} on your OnboardOps account.`, title: "Confirm this email address", paragraphs: [`Hi ${name}, someone added ${address} to an OnboardOps account. Confirm it to use this address to sign in and find your workplaces.`, "This link works for 24 hours."], button: { label: "Confirm email", url }, note: "If you didn't add this address, ignore this email and it will not be used." }),

  magicLink: (name: string, url: string, workspace?: string) =>
    mail("Your OnboardOps sign-in link", { icon: "magic", preheader: "Tap the button to sign in. The link works once and expires in 15 minutes.", title: workspace ? `Sign in to ${workspace}` : "Sign in to OnboardOps", paragraphs: [`Hi ${name}, tap the button below to finish signing in. No password needed.`, "This link works once and expires in 15 minutes."], button: { label: "Continue to sign in", url }, note: "If you didn't ask for this, you can safely ignore this email. Nobody can sign in without the link." }),

  verify: (name: string, url: string) =>
    mail("Verify your email for OnboardOps", { icon: "verify", preheader: "Confirm your email so you can find and join your workplaces.", title: "Verify your email", paragraphs: [`Hi ${name}, confirm this is your email address so you can see and join the workplaces you are employed at.`, "This link works for 24 hours."], button: { label: "Verify email", url }, note: "If you didn't create an account, you can safely ignore this email." }),

  reset: (name: string, url: string) =>
    mail("Reset your OnboardOps password", { icon: "key", preheader: "Choose a new password. The link expires in 1 hour.", title: "Reset your password", paragraphs: [`Hi ${name}, someone asked to reset the password for your OnboardOps account. Choose a new one with the button below.`, "This link works once and expires in 1 hour."], button: { label: "Choose a new password", url }, note: "If it wasn't you, ignore this email. Your password stays the same." }),

  invite: (name: string, workspace: string, url: string) =>
    mail(`You're invited to ${workspace} on OnboardOps`, { icon: "invite", preheader: `Set your password to join ${workspace}.`, title: `You're invited to ${workspace}`, paragraphs: [`Hi ${name}, you've been given access to ${workspace} on OnboardOps. Choose a password to get started.`, "The link works once and expires in 7 days."], button: { label: "Set your password", url }, note: `After that, sign in any time at ${appUrl()}/login.` }),

  welcome: (name: string, workspace: string, courses: string[]) =>
    mail(`Welcome to ${workspace}`, { icon: "welcome", preheader: `You've been added to ${workspace}.`, title: `Welcome to ${workspace}`, paragraphs: [`Hi ${name}, you've been added to ${workspace}.`, courses.length ? "Here is the training you need to complete:" : "No training is assigned to you yet."], list: courses, button: { label: "Sign in", url: `${appUrl()}/login` } }),

  courseAssigned: (name: string, course: string, reason: string) =>
    mail(`Training assigned: ${course}`, { icon: "book", preheader: `${course} was assigned to you.`, title: "New training assigned", paragraphs: [`Hi ${name}, a course was assigned to you.`], details: [["Course", course], ["Why", reason]], button: { label: "Open my portal", url: portal() } }),

  infraction: (name: string, caseNumber: string, severity: string, summary: string) =>
    mail(`Action required: ${caseNumber} needs your acknowledgment`, { icon: "alert", preheader: `${caseNumber} needs your signature.`, title: "A notice needs your signature", paragraphs: [`Hi ${name}, a ${sev(severity)} was recorded for you.`, "Please read it and sign to confirm you received it. Signing confirms receipt, not agreement."], details: [["Case", caseNumber], ["Type", sev(severity)], ["Summary", summary]], button: { label: "Review and sign", url: portal() } }),

  acknowledged: (issuer: string, employee: string, caseNumber: string) =>
    mail(`${employee} acknowledged ${caseNumber}`, { icon: "seal", preheader: `${employee} signed ${caseNumber}.`, title: `${employee} signed ${caseNumber}`, paragraphs: [`Hi ${issuer}, ${employee} signed the acknowledgment for ${caseNumber}.`], button: { label: "Open infractions", url: `${appUrl()}/app/infractions` } }),

  reminder: (name: string, course: string, when: string) =>
    mail(`Training reminder: ${course}`, { icon: "clock", preheader: `${course} ${when}.`, title: "Training reminder", paragraphs: [`Hi ${name}, "${course}" ${when}.`], button: { label: "Open my portal", url: portal() } }),

  policy: (name: string, policy: string) =>
    mail(`Please review and sign: ${policy}`, { icon: "pen", preheader: `${policy} needs your acknowledgment.`, title: "Please review and sign", paragraphs: [`Hi ${name}, a policy needs your acknowledgment: "${policy}".`], button: { label: "Read and sign", url: portal() } }),

  requestDecision: (name: string, kind: string, status: string, note: string) =>
    mail(`Your ${kind} request was ${status.toLowerCase()}`, { icon: "calendar", preheader: `Your ${kind} request was ${status.toLowerCase()}.`, title: `Your request was ${status.toLowerCase()}`, paragraphs: [`Hi ${name}, your ${kind} request was ${status.toLowerCase()}.`], details: note ? [["Note from your manager", note]] : undefined, button: { label: "Open my portal", url: portal() } }),

  report: (name: string, workspace: string, lines: string[]) =>
    mail(`${workspace}: workforce summary`, { icon: "calendar", preheader: "Your workforce summary.", title: "Workforce summary", paragraphs: [`Hi ${name}, here is where ${workspace} stands right now.`], details: lines.map((l) => { const i = l.indexOf(": "); return [l.slice(0, i), l.slice(i + 2)] as [string, string]; }), button: { label: "Open Command Center", url: `${appUrl()}/app/overview` } }),

  accountBanned: (name: string, reason: string) =>
    mail("Your OnboardOps account has been suspended", { icon: "alert", preheader: "Your account is suspended. You can appeal.", title: "Your account is suspended", paragraphs: [`Hi ${name}, your OnboardOps account has been suspended, so you cannot sign in.`, `Reason: ${reason}`, "If you think this is a mistake, you can appeal and a person will review it."], button: { label: "Appeal this decision", url: `${appUrl()}/appeal` }, note: "Your records are not deleted." }),

  accountUnbanned: (name: string) =>
    mail("Your OnboardOps account is active again", { icon: "verify", preheader: "Your account has been restored.", title: "Your account is active again", paragraphs: [`Hi ${name}, your OnboardOps account has been restored and you can sign in again.`], button: { label: "Sign in", url: `${appUrl()}/login` } }),

  moderationWarning: (name: string, reason: string) =>
    mail("A notice about your OnboardOps account", { icon: "alert", preheader: "Please read this notice.", title: "A notice about your account", paragraphs: [`Hi ${name}, we are writing about your OnboardOps account.`, reason, "Please make sure your use follows our acceptable use policy. Repeated problems can lead to suspension."], button: { label: "Read the policy", url: `${appUrl()}/legal/acceptable-use` } }),

  appealDecided: (name: string, overturned: boolean, note: string) =>
    mail("Your appeal has been decided", { icon: "seal", preheader: overturned ? "Your appeal was upheld." : "Your appeal was reviewed.", title: overturned ? "Your appeal was upheld" : "Your appeal was reviewed", paragraphs: [`Hi ${name}, we have reviewed your appeal.`, overturned ? "The decision has been reversed and access is restored." : "The decision stays in place.", note ? `Reason: ${note}` : ""].filter(Boolean), button: overturned ? { label: "Sign in", url: `${appUrl()}/login` } : undefined }),

  supportReply: (name: string, ref: string, body: string) =>
    mail(`Re: your OnboardOps support request (${ref})`, { icon: "chat", preheader: "We replied to your support request.", title: "We replied to your request", paragraphs: [`Hi ${name},`, ...body.split(/\n{2,}/)], details: [["Reference", ref]], button: { label: "Contact support", url: `${appUrl()}/contact` }, note: "You can reply to this email or use the contact form.", align: "left" }),

  supportCode: (code: string) =>
    mail("Your OnboardOps support code", { icon: "verify", preheader: `Your code is ${code}.`, title: "Your support code", paragraphs: ["Use this code in the chat to see your past conversations with us. It works for 15 minutes.", `Your code: ${code}`], note: "If you didn't ask for this, ignore this email. Nobody can see your conversations without the code.", align: "left" }),

  supportAccess: (owner: string, workspace: string, staff: string, reason: string, until: string) =>
    mail(`OnboardOps support accessed ${workspace}`, { icon: "eye", preheader: `${staff} opened read-only support access.`, title: "Support opened read-only access", paragraphs: [`Hi ${owner}, ${staff} from OnboardOps support opened read-only access to ${workspace}. They can look but not change anything.`], details: [["Who", staff], ["Reason", reason], ["Expires", until]], button: { label: "View your audit log", url: `${appUrl()}/app/audit` }, note: "This is recorded in your audit log. If you did not expect it, contact us right away." }),

  workspaceLocked: (owner: string, workspace: string, reason: string) =>
    mail(`${workspace} has been locked`, { icon: "lock", preheader: `${workspace} is locked.`, title: `${workspace} is locked`, paragraphs: [`Hi ${owner}, OnboardOps locked your workspace. Nobody can use it until the issue is resolved.`, "You can still sign in to read the reason and download your data."], details: [["Reason", reason]], button: { label: "Contact support", url: `${appUrl()}/contact` } }),

  workspaceUnlocked: (owner: string, workspace: string) =>
    mail(`${workspace} is unlocked`, { icon: "unlock", preheader: `${workspace} is available again.`, title: "Your workspace is unlocked", paragraphs: [`Hi ${owner}, ${workspace} is available again. Everyone can sign in as usual.`], button: { label: "Sign in", url: `${appUrl()}/login` } }),

  privacyDone: (name: string, ref: string, what: string) =>
    mail(`Your privacy request (${ref}) is complete`, { icon: "shield", preheader: "Your privacy request is complete.", title: "Your privacy request is complete", paragraphs: [`Hi ${name},`, what], details: [["Reference", ref]] }),

  staffAdded: (name: string, role: string) =>
    mail("You were added to the OnboardOps team console", { icon: "team", preheader: `You now have the ${role} role.`, title: "You're on the OnboardOps team", paragraphs: [`Hi ${name}, you now have the ${role} role in the OnboardOps staff console. Sign in with your OnboardOps account.`], button: { label: "Open the staff console", url: `${appUrl()}/admin` } }),

  certifyIssued: (opts: {
    name: string;
    courseTitle: string;
    standardRef: string;
    certId: string;
    issuedLong: string;
    expiresLong: string;
    token: string;
    score?: number;
  }) => {
    const base = appUrl();
    const enc = encodeURIComponent(opts.token);
    const certUrl = `${base}/certify/certificate?token=${enc}`;
    const pdfUrl = `${base}/api/certify/certificate/pdf?token=${enc}`;
    const passUrl = `${base}/certify/pass?token=${enc}`;
    const verifyUrl = `${base}/certify/verify?token=${enc}`;
    return mail(`Your ${opts.courseTitle} certificate is ready (${opts.certId})`, {
      icon: "seal",
      preheader: `Congratulations ${opts.name}! Your ${opts.courseTitle} credential (${opts.certId}) is ready.`,
      title: `Certificate Issued: ${opts.courseTitle}`,
      paragraphs: [],
      blocks: [
        {
          t: "p",
          v: `Hi **${opts.name}**, congratulations on passing **${opts.courseTitle}** on OnboardOps Certify. Your digital certificate and printable CR80 wallet card are ready.`,
        },
        {
          t: "details",
          v: [
            ["Recipient", opts.name],
            ["Credential", opts.courseTitle],
            ["Certificate ID", opts.certId],
            ...(typeof opts.score === "number" ? ([["Exam Score", `${opts.score}%`]] as [string, string][]) : []),
            ["Issued", opts.issuedLong],
            ["Valid Through", opts.expiresLong],
            ["Standard", opts.standardRef],
            ["Instructor", "Jordan Elwood Daniels · OnboardOps Certify"],
          ],
        },
        {
          t: "callout",
          tone: "ok",
          v: "Your 2-page PDF includes both your full Certificate of Completion and your cut-out CR80 Wallet Provider Card.",
        },
        {
          t: "ul",
          v: [
            `[Download 2-Page PDF](${pdfUrl})`,
            `[Open Mobile Wallet Pass](${passUrl})`,
            `[Verify Credential Online](${verifyUrl})`,
          ],
        },
      ],
      button: { label: "View & Download Certificate", url: certUrl },
      note: "Keep this email for your records. Employers can verify your credential anytime using the verification link or Certificate ID above.",
      footer: "Issued 100% free by OnboardOps Certify (onboardops.org/certify).",
      align: "left",
    });
  },

  certifyRenewalReminder: (opts: {
    name: string;
    courseTitle: string;
    courseSlug: string;
    certId: string;
    expiresLong: string;
    daysLeft: number;
  }) => {
    const base = appUrl();
    const expired = opts.daysLeft <= 0;
    const when = expired ? "has expired" : `expires in ${opts.daysLeft} day${opts.daysLeft === 1 ? "" : "s"}`;
    return mail(
      expired
        ? `Action needed: Your ${opts.courseTitle} credential has expired`
        : `Renewal reminder: ${opts.courseTitle} ${when}`,
      {
        icon: "clock",
        preheader: `Your ${opts.courseTitle} credential (${opts.certId}) ${when}. Renew free on OnboardOps Certify.`,
        title: expired ? "Credential expired — renew free" : "Certification renewal reminder",
        paragraphs: [],
        blocks: [
          {
            t: "p",
            v: `Hi **${opts.name}**, your **${opts.courseTitle}** credential (${opts.certId}) ${when} (${opts.expiresLong}).`,
          },
          {
            t: "details",
            v: [
              ["Credential", opts.courseTitle],
              ["Certificate ID", opts.certId],
              ["Renewal Date", opts.expiresLong],
              ["Cost to Renew", "$0.00 (100% Free)"],
            ],
          },
          {
            t: "callout",
            tone: expired ? "danger" : "warn",
            v: "Review the updated study modules and pass the exam to generate a fresh 2-page PDF certificate and wallet card immediately.",
          },
        ],
        button: { label: "Renew Free Now", url: `${base}/certify/course/${opts.courseSlug}` },
        note: "Renewal includes updated ILCOR/AHA, OSHA, FDA, or HIPAA guideline modules at zero cost.",
        footer: "OnboardOps Certify · onboardops.org/certify",
        align: "left",
      }
    );
  },

  certifyStudyGuide: (opts: { name?: string; courseTitle: string; courseSlug: string; standardRef: string; durationMins: number }) => {
    const base = appUrl();
    const greeting = opts.name ? `Hi **${opts.name}**,` : "Hi there,";
    return mail(`Study Guide & Prep Kit: ${opts.courseTitle}`, {
      icon: "book",
      preheader: `Your free study guide PDF, flashcards, and scenarios for ${opts.courseTitle}.`,
      title: `Study Kit: ${opts.courseTitle}`,
      paragraphs: [],
      blocks: [
        {
          t: "p",
          v: `${greeting} here are your free study materials for **${opts.courseTitle}** (${opts.standardRef}).`,
        },
        {
          t: "details",
          v: [
            ["Course", opts.courseTitle],
            ["Standard", opts.standardRef],
            ["Estimated Time", `~${opts.durationMins} minutes`],
            ["Passing Score", "85% (unlimited free retakes)"],
          ],
        },
        {
          t: "ul",
          v: [
            `[Download Printable Study Guide (PDF)](${base}/api/certify/course/${opts.courseSlug}/guide-pdf)`,
            `[Practice with Interactive Flashcards](${base}/certify/flashcards)`,
            `[Run Branching Emergency Scenarios](${base}/certify/scenarios)`,
          ],
        },
      ],
      button: { label: "Start Course & Exam", url: `${base}/certify/course/${opts.courseSlug}` },
      note: "Audio read-aloud and practice knowledge checks are built into every study module.",
      footer: "OnboardOps Certify · onboardops.org/certify",
      align: "left",
    });
  },

  certifyExamRetry: (opts: { name: string; courseTitle: string; courseSlug: string; score: number; passPct: number }) => {
    const base = appUrl();
    return mail(`Keep going: ${opts.courseTitle} exam review (${opts.score}%)`, {
      icon: "book",
      preheader: `You scored ${opts.score}% on ${opts.courseTitle}. Review the study guide and retake free anytime.`,
      title: "Review & retake anytime for free",
      paragraphs: [],
      blocks: [
        {
          t: "p",
          v: `Hi **${opts.name}**, you scored **${opts.score}%** on **${opts.courseTitle}**. A score of **${opts.passPct}%** is required to issue your certificate.`,
        },
        {
          t: "callout",
          tone: "info",
          v: "Retakes are 100% free and unlimited. Review the missed topics below and try again whenever you're ready.",
        },
        {
          t: "ul",
          v: [
            `[Download Printable Study Guide (PDF)](${base}/api/certify/course/${opts.courseSlug}/guide-pdf)`,
            `[Review Key Ratios & Temps with Flashcards](${base}/certify/flashcards)`,
          ],
        },
      ],
      button: { label: "Return to Course", url: `${base}/certify/course/${opts.courseSlug}` },
      note: "Questions and answer choices are freshly shuffled on every attempt.",
      footer: "OnboardOps Certify · onboardops.org/certify",
      align: "left",
    });
  },

  certifyGroupAssignment: (opts: {
    recipientName: string;
    managerName: string;
    organization: string;
    courseTitle: string;
    courseSlug: string;
    dueDate?: string;
  }) => {
    const base = appUrl();
    return mail(`${opts.organization} assigned you: ${opts.courseTitle}`, {
      icon: "invite",
      preheader: `${opts.managerName} assigned ${opts.courseTitle} on OnboardOps Certify.`,
      title: `Training assigned: ${opts.courseTitle}`,
      paragraphs: [],
      blocks: [
        {
          t: "p",
          v: `Hi **${opts.recipientName}**, **${opts.managerName}** at **${opts.organization}** asked you to complete **${opts.courseTitle}** on OnboardOps Certify.`,
        },
        {
          t: "details",
          v: [
            ["Assigned By", `${opts.managerName} (${opts.organization})`],
            ["Course", opts.courseTitle],
            ...(opts.dueDate ? ([["Due Date", opts.dueDate]] as [string, string][]) : []),
            ["Fee", "$0.00 (Free for all staff)"],
          ],
        },
      ],
      button: { label: "Start Free Certification", url: `${base}/certify/course/${opts.courseSlug}` },
      note: "Once you pass, download your 2-page PDF certificate or share your verification link with your manager.",
      footer: "OnboardOps Certify · onboardops.org/certify",
      align: "left",
    });
  },

  certifyVerificationReceipt: (opts: {
    recipientName: string;
    courseTitle: string;
    certId: string;
    issuedLong: string;
    expiresLong: string;
    valid: boolean;
    token: string;
  }) => {
    const base = appUrl();
    const verifyUrl = `${base}/certify/verify?token=${encodeURIComponent(opts.token)}`;
    return mail(`Verification Receipt: ${opts.recipientName} — ${opts.certId}`, {
      icon: "verify",
      preheader: `Credential ${opts.certId} is ${opts.valid ? "VALID" : "EXPIRED"} for ${opts.recipientName}.`,
      title: opts.valid ? "Verified Valid Credential" : "Credential Verification (Expired)",
      paragraphs: [],
      blocks: [
        {
          t: "p",
          v: `Here is your official OnboardOps Certify verification receipt for **${opts.recipientName}**.`,
        },
        {
          t: "details",
          v: [
            ["Status", opts.valid ? "VALID & ACTIVE" : "EXPIRED"],
            ["Holder", opts.recipientName],
            ["Credential", opts.courseTitle],
            ["Certificate ID", opts.certId],
            ["Issued", opts.issuedLong],
            ["Valid Through", opts.expiresLong],
            ["Instructor", "Jordan Elwood Daniels · OnboardOps Certify"],
          ],
        },
      ],
      button: { label: "Open Live Verification", url: verifyUrl },
      note: "Signed cryptographically with HMAC-SHA256 by OnboardOps Certify.",
      footer: "OnboardOps Certify · onboardops.org/certify",
      align: "left",
    });
  },

  certifyWelcome: (opts: { name: string }) => {
    const base = appUrl();
    return mail("Welcome to OnboardOps Certify — 15 free certifications", {
      icon: "welcome",
      preheader: "Unlimited free BLS, CPR, First Aid, Food Safety, HIPAA & OSHA certifications.",
      title: "Welcome to OnboardOps Certify",
      paragraphs: [],
      blocks: [
        {
          t: "p",
          v: `Hi **${opts.name}**, welcome to **OnboardOps Certify**. Every course, study guide, flashcard deck, and printable PDF certificate is 100% free.`,
        },
        {
          t: "ul",
          v: [
            `[Browse all 15 free courses](${base}/certify)`,
            `[Practice with Interactive Flashcards](${base}/certify/flashcards)`,
            `[Train on Emergency Scenarios](${base}/certify/scenarios)`,
            `[Read Safety & Compliance Guides](${base}/certify/blog)`,
          ],
        },
      ],
      button: { label: "Browse Free Courses", url: `${base}/certify` },
      note: "No subscriptions, no hidden fees, and instant QR-verified credentials.",
      footer: "OnboardOps Certify · onboardops.org/certify",
      align: "left",
    });
  },

  certifyLaunch: (opts: { name: string }) => {
    const base = appUrl();
    return mail("Introducing OnboardOps Certify — 15 Free Safety & Compliance Certifications", {
      icon: "seal",
      preheader: "Free, unlimited BLS, CPR/AED, First Aid, Food Safety, HIPAA & OSHA certifications — now built right into OnboardOps.",
      title: "Introducing OnboardOps Certify",
      paragraphs: [],
      blocks: [
        {
          t: "p",
          v: `Hi **${opts.name || "there"}**, we're excited to announce **OnboardOps Certify** — a 100% free, unlimited safety and compliance certification platform built directly into OnboardOps at **onboardops.org/certify**.`,
        },
        {
          t: "p",
          v: "Whether you're onboarding new staff or keeping your own credentials current, every course, study guide, exam, and certificate is completely free — no subscriptions, no paywalls, and no hidden fees.",
        },
        {
          t: "ul",
          v: [
            "**15 Free Courses:** Basic Life Support (BLS), Standard CPR & AED, Pediatric CPR & Infant Choking, Standard First Aid, Bloodborne Pathogens (OSHA 1910.1030), Food Handler & Food Manager (FDA Food Code), Allergen Awareness (Big 9), HIPAA Privacy & Security, Mental Health First Aid & De-escalation, Fire Safety (PASS/RACE), Hazard Communication (SDS), and Workplace Harassment Prevention.",
            "**Instant 2-Page PDF & Wallet Card:** Pass an exam to download a full Certificate of Completion (Page 1) and a cut-out CR80 Wallet Provider Card (Page 2) in OnboardOps Blue, Classic Navy/Gold, or Minimalist Black — plus 1-click Add to LinkedIn and a Mobile Pass.",
            "**Built-In Study Tools & ADA Accessibility:** Printable Study Guide PDFs, Module Knowledge Checks, 22 Interactive Flashcards, Branching Emergency Scenarios, Audio Read-Aloud (TTS), and an optional 20-Minute Timed Exam Mode.",
            "**Instant Employer Verification:** Every certificate includes a QR code and signed verification link at onboardops.org/certify/verify.",
          ],
        },
        {
          t: "details",
          v: [
            ["Where to access", `${base}/certify`],
            ["Cost", "$0.00 (100% free, unlimited retakes)"],
            ["Issued & Signed By", "Jordan Elwood Daniels · Instructor, OnboardOps Certify"],
          ],
        },
      ],
      button: { label: "Explore Free Certifications", url: `${base}/certify` },
      note: "Note: OnboardOps Certify provides online cognitive training and examination aligned with published ILCOR/AHA/ECC, OSHA, FDA, and HIPAA guidelines. Verify local acceptance if an employer or licensing board requires an in-person hands-on skills evaluation.",
      footer: "You received this one-time product announcement because you have an OnboardOps account.",
      align: "left",
    });
  },
};
