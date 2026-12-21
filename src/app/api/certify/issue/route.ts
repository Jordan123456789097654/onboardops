import { getCourse } from "@/lib/certify/courses";
import { issueCertificateToken } from "@/lib/certify/cert-token";
import { emails, sendEmail } from "@/lib/email";
import { getCurrentUser } from "@/lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      courseSlug?: string;
      name?: string;
      email?: string;
      answers?: Record<string, number>;
    };
    const course = getCourse(String(body.courseSlug ?? ""));
    if (!course) {
      return Response.json({ error: "Course not found." }, { status: 404 });
    }
    const name = String(body.name ?? "").trim();
    if (name.length < 2 || name.length > 80) {
      return Response.json({ error: "Enter your full name (2–80 characters) for the certificate." }, { status: 400 });
    }

    const answers = body.answers ?? {};
    let correct = 0;
    const feedback: Record<string, { ok: boolean; correctIndex: number; explanation: string }> = {};
    const topicMap: Record<string, { correct: number; total: number }> = {};

    for (const q of course.questions) {
      const picked = answers[q.id];
      const ok = picked === q.correctIndex;
      if (ok) correct++;
      feedback[q.id] = { ok, correctIndex: q.correctIndex, explanation: q.explanation };

      const topic = q.topic || "General";
      if (!topicMap[topic]) {
        topicMap[topic] = { correct: 0, total: 0 };
      }
      topicMap[topic].total++;
      if (ok) topicMap[topic].correct++;
    }

    const topicScores = Object.entries(topicMap).map(([topic, stats]) => ({
      topic,
      correct: stats.correct,
      total: stats.total,
      pct: Math.round((stats.correct / stats.total) * 100),
    }));

    const score = Math.round((correct / course.questions.length) * 100);
    const passed = score >= course.passPct;
    const requestedEmail = String(body.email ?? "").trim();
    let targetEmail = EMAIL_RE.test(requestedEmail) ? requestedEmail : "";
    if (!targetEmail) {
      const user = await getCurrentUser().catch(() => null);
      if (user?.email) targetEmail = user.email;
    }

    if (!passed) {
      if (targetEmail) {
        const retryMsg = emails.certifyExamRetry({
          name,
          courseTitle: course.title,
          courseSlug: course.slug,
          score,
          passPct: course.passPct,
        });
        await sendEmail(targetEmail, retryMsg.subject, retryMsg.text, {
          html: retryMsg.html,
          kind: "certify",
        }).catch(() => {});
      }
      return Response.json({
        passed: false,
        score,
        correct,
        total: course.questions.length,
        feedback,
        topicScores,
      });
    }

    const { token, payload } = issueCertificateToken(name, course.slug);

    let emailSent = false;
    if (targetEmail) {
      const fmt = (iso: string) =>
        new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
      const msg = emails.certifyIssued({
        name,
        courseTitle: course.title,
        standardRef: course.standardRef,
        certId: payload.id,
        issuedLong: fmt(payload.issuedAt),
        expiresLong: fmt(payload.expiresAt),
        token,
        score,
      });
      const sent = await sendEmail(targetEmail, msg.subject, msg.text, {
        html: msg.html,
        kind: "certify",
      }).catch(() => ({ ok: false }));
      emailSent = sent.ok;
    }

    return Response.json({
      passed: true,
      score,
      correct,
      total: course.questions.length,
      token,
      certId: payload.id,
      emailSent,
      certificateUrl: `/certify/certificate?token=${encodeURIComponent(token)}`,
      feedback,
      topicScores,
    });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}
