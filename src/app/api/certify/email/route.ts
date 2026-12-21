import { verifyCertificateToken } from "@/lib/certify/cert-token";
import { getCourse } from "@/lib/certify/courses";
import { emails, sendEmail } from "@/lib/email";
import { getCurrentUser } from "@/lib/auth";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      type?: "certificate" | "verification" | "study-guide";
      token?: string;
      courseSlug?: string;
      email?: string;
    };

    const type = body.type ?? "certificate";

    let to = String(body.email ?? "").trim();
    if (!to) {
      const user = await getCurrentUser().catch(() => null);
      if (user?.email) to = user.email;
    }

    if (!to || !EMAIL_RE.test(to)) {
      return Response.json({ error: "Enter a valid email address." }, { status: 400 });
    }

    if (type === "study-guide") {
      const course = getCourse(String(body.courseSlug ?? ""));
      if (!course) {
        return Response.json({ error: "Course not found." }, { status: 404 });
      }
      const msg = emails.certifyStudyGuide({
        courseTitle: course.title,
        courseSlug: course.slug,
        standardRef: course.standardRef,
        durationMins: course.durationMins,
      });
      const result = await sendEmail(to, msg.subject, msg.text, { html: msg.html, kind: "certify" });
      if (!result.ok) {
        return Response.json({ error: result.error || "Unable to send email right now." }, { status: 500 });
      }
      return Response.json({ ok: true, sentTo: to });
    }

    const token = String(body.token ?? "").trim();
    const verified = token ? verifyCertificateToken(token) : { valid: false as const };
    if (!verified.valid) {
      return Response.json({ error: "Invalid certificate token." }, { status: 400 });
    }

    const course = getCourse(verified.payload.courseSlug);
    if (!course) {
      return Response.json({ error: "Course not found." }, { status: 404 });
    }

    const fmt = (iso: string) =>
      new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

    const msg =
      type === "verification"
        ? emails.certifyVerificationReceipt({
            recipientName: verified.payload.name,
            courseTitle: course.title,
            certId: verified.payload.id,
            issuedLong: fmt(verified.payload.issuedAt),
            expiresLong: fmt(verified.payload.expiresAt),
            valid: new Date(verified.payload.expiresAt).getTime() > Date.now(),
            token,
          })
        : emails.certifyIssued({
            name: verified.payload.name,
            courseTitle: course.title,
            standardRef: course.standardRef,
            certId: verified.payload.id,
            issuedLong: fmt(verified.payload.issuedAt),
            expiresLong: fmt(verified.payload.expiresAt),
            token,
          });

    const result = await sendEmail(to, msg.subject, msg.text, {
      html: msg.html,
      kind: "certify",
    });

    if (!result.ok) {
      return Response.json(
        { error: result.error || "Unable to send certificate email right now." },
        { status: 500 }
      );
    }

    return Response.json({ ok: true, sentTo: to });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}
