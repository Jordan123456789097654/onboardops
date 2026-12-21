import { createHmac, timingSafeEqual } from "crypto";
import { getCourse } from "./courses";

export type CertPayload = {
  id: string;
  name: string;
  courseSlug: string;
  issuedAt: string;
  expiresAt: string;
  instructor?: string;
  handsOn?: boolean;
};

const secret = () => process.env.CERT_SECRET || "onboardops-certify-public-signing-key-2026";

function signRaw(data: string): string {
  return createHmac("sha256", secret()).update(data).digest("base64url");
}

export function issueCertificateToken(
  name: string,
  courseSlug: string,
  opts?: { instructor?: string; handsOn?: boolean }
): { token: string; payload: CertPayload } {
  const course = getCourse(courseSlug);
  if (!course) throw new Error("Course not found");
  const now = new Date();
  const exp = new Date(now);
  exp.setFullYear(exp.getFullYear() + course.validYears);
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  const id = `OOC-${now.toISOString().slice(0, 10).replace(/-/g, "")}-${rand}`;
  const cleanInstructor = opts?.instructor?.trim().slice(0, 80);
  const payload: CertPayload = {
    id,
    name: name.trim().slice(0, 80),
    courseSlug,
    issuedAt: now.toISOString(),
    expiresAt: exp.toISOString(),
    ...(cleanInstructor ? { instructor: cleanInstructor } : {}),
    ...(opts?.handsOn ? { handsOn: true } : {}),
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = signRaw(encoded);
  return { token: `${encoded}.${sig}`, payload };
}

export function verifyCertificateToken(token: string): { valid: true; payload: CertPayload; expired: boolean } | { valid: false } {
  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };
  const [encoded, sig] = parts;
  const expected = signRaw(encoded);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return { valid: false };
  try {
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as CertPayload;
    if (!payload?.id || !payload?.name || !payload?.courseSlug || !getCourse(payload.courseSlug)) return { valid: false };
    const expired = Date.parse(payload.expiresAt) < Date.now();
    return { valid: true, payload, expired };
  } catch {
    return { valid: false };
  }
}
