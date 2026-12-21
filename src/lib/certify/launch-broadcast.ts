import { prisma } from "@/lib/prisma";
import { emails, sendEmail } from "@/lib/email";

const JOB_NAME = "certify-launch-broadcast-v1";
const EMAIL_KIND = "certify-launch";

function hasValidDbAndResend() {
  const db = process.env.DATABASE_URL?.trim() || "";
  const resend = process.env.RESEND_API_KEY?.trim() || "";
  const validDb = db.startsWith("postgresql://") || db.startsWith("postgres://");
  const validResend = resend.length > 5 && resend !== "[SENSITIVE]";
  return validDb && validResend;
}

export async function sendCertifyLaunchBroadcast(): Promise<{
  ran: boolean;
  reason?: string;
  total: number;
  sent: number;
  skipped: number;
  failed: number;
}> {
  if (!hasValidDbAndResend()) {
    return {
      ran: false,
      reason: "DATABASE_URL or RESEND_API_KEY not configured",
      total: 0,
      sent: 0,
      skipped: 0,
      failed: 0,
    };
  }

  const startedAt = Date.now();
  const existing = await prisma.jobRun
    .findFirst({ where: { name: JOB_NAME, ok: true }, select: { id: true } })
    .catch(() => null);
  if (existing) {
    return {
      ran: false,
      reason: "Already completed",
      total: 0,
      sent: 0,
      skipped: 0,
      failed: 0,
    };
  }

  const alreadySentRows = await prisma.emailLog
    .findMany({
      where: { kind: EMAIL_KIND, status: "SENT" },
      select: { to: true },
    })
    .catch(() => []);
  const alreadySent = new Set(alreadySentRows.map((r) => r.to.toLowerCase()));

  const users = await prisma.user.findMany({
    where: { bannedAt: null },
    select: { email: true, name: true },
  });

  let sent = 0;
  let skipped = 0;
  let failed = 0;

  for (const user of users) {
    const email = user.email.trim().toLowerCase();
    if (!email || alreadySent.has(email)) {
      skipped++;
      continue;
    }
    const msg = emails.certifyLaunch({ name: user.name });
    const res = await sendEmail(user.email, msg.subject, msg.text, {
      html: msg.html,
      kind: EMAIL_KIND,
    });
    if (res.ok) {
      sent++;
      alreadySent.add(email);
    } else {
      failed++;
    }
  }

  await prisma.jobRun
    .create({
      data: {
        name: JOB_NAME,
        ok: true,
        summary: { total: users.length, sent, skipped, failed },
        durationMs: Date.now() - startedAt,
      },
    })
    .catch(() => {});

  return {
    ran: true,
    total: users.length,
    sent,
    skipped,
    failed,
  };
}

let scheduled = false;

export function scheduleCertifyLaunchBroadcastOnce() {
  if (scheduled) return;
  if (typeof window !== "undefined") return;
  if (process.env.NEXT_PHASE === "phase-production-build") return;
  if (process.env.NODE_ENV !== "production") return;
  scheduled = true;
  setTimeout(() => {
    void sendCertifyLaunchBroadcast().catch(() => {});
  }, 6000);
}
