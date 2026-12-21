"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { writeAudit } from "@/lib/audit";
import { ALL_ROLES, MANAGEMENT_ROLES, requireWorkspaceRole } from "@/lib/rbac";
import { notifyEmployee } from "@/lib/notify";
import { emails, sendEmail } from "@/lib/email";
import { COURSES, getCourse } from "@/lib/certify/courses";
import { issueCertificateToken, verifyCertificateToken } from "@/lib/certify/cert-token";
import { run } from "./_util";

const requireSchema = z.object({
  courseSlugs: z.array(z.string().min(1)).min(1, "Select at least one certification"),
  employeeIds: z.array(z.string().min(1)).min(1, "Select at least one employee"),
  reason: z.string().trim().default("Required certification"),
  dueDate: z.string().trim().optional(),
});

function extractToken(raw: string): string {
  const s = raw.trim();
  if (!s) return "";
  if (s.includes("token=")) {
    try {
      const u = new URL(s.startsWith("http") ? s : `https://onboardops.org${s.startsWith("/") ? "" : "/"}${s}`);
      return u.searchParams.get("token")?.trim() ?? s;
    } catch {
      const match = s.match(/token=([^&\s]+)/);
      return match ? decodeURIComponent(match[1]) : s;
    }
  }
  return s;
}

export async function requireCertifyAction(input: unknown) {
  return run(async () => {
    const ctx = await requireWorkspaceRole(MANAGEMENT_ROLES);
    const d = requireSchema.parse(input);

    const employees = await prisma.employeeProfile.findMany({
      where: { workspaceId: ctx.workspaceId, id: { in: d.employeeIds }, status: { not: "TERMINATED" } },
      select: { id: true, staffCode: true, fullName: true, email: true },
    });
    if (employees.length === 0) throw new Error("No active employees selected.");

    const dueOverride = d.dueDate ? new Date(`${d.dueDate}T23:59:59Z`) : null;
    if (dueOverride && Number.isNaN(dueOverride.getTime())) throw new Error("Invalid due date.");

    let coursesConfigured = 0;
    let assignedCount = 0;

    for (const slug of d.courseSlugs) {
      const cert = getCourse(slug);
      if (!cert) continue;

      const courseTitle = `${cert.title} (Certify)`;
      let wsCourse = await prisma.course.findFirst({
        where: { workspaceId: ctx.workspaceId, title: courseTitle },
        select: { id: true, title: true, defaultDueDays: true },
      });

      if (!wsCourse) {
        wsCourse = await prisma.course.create({
          data: {
            workspaceId: ctx.workspaceId,
            title: courseTitle,
            description: `Required OnboardOps Certify credential (${cert.standardRef}). Complete free at /certify/course/${cert.slug} and submit your certificate token here.`,
            category: "OnboardOps Certify",
            passingScore: cert.passPct,
            cooldownMinutes: 0,
            isRemedial: false,
            isPublished: true,
            validityDays: cert.validYears * 365,
            defaultDueDays: 14,
            lessons: {
              create: [
                {
                  orderIndex: 0,
                  title: `Complete ${cert.title} on OnboardOps Certify`,
                  minReadSeconds: 0,
                  contentMarkdown: `This workplace requirement is fulfilled by completing **${cert.title}** on **OnboardOps Certify** (${cert.standardRef}).\n\n1. Open the free course at [/certify/course/${cert.slug}](/certify/course/${cert.slug}).\n2. Review all ${cert.lessons.length} study modules and pass the ${cert.questions.length}-question exam (${cert.passPct}%+).\n3. Copy your certificate link or token from the certificate page and paste it in the verification box above to mark this requirement complete.`,
                },
              ],
            },
            questions: {
              create: [
                {
                  orderIndex: 0,
                  prompt: `Have you completed ${cert.title} on OnboardOps Certify and obtained a valid certificate?`,
                  options: [
                    "Yes — I have my signed OnboardOps Certify certificate",
                    "Not yet — I still need to complete it at /certify",
                    "I need to review the study guide first",
                    "I am unsure",
                  ],
                  correctOptionIndex: 0,
                  explanation: "Complete the official exam at /certify and submit your signed token to verify completion.",
                },
              ],
            },
          },
          select: { id: true, title: true, defaultDueDays: true },
        });
      }
      coursesConfigured++;

      const due = dueOverride ?? new Date(Date.now() + wsCourse.defaultDueDays * 86400_000);
      const existing = await prisma.courseEnrollment.findMany({
        where: { courseId: wsCourse.id, employeeId: { in: employees.map((e) => e.id) } },
        select: { employeeId: true, status: true },
      });
      const skip = new Set(
        existing.filter((e) => e.status === "ASSIGNED" || e.status === "PASSED").map((e) => e.employeeId)
      );

      for (const emp of employees) {
        if (skip.has(emp.id)) continue;
        await prisma.$transaction(async (tx) => {
          await tx.courseEnrollment.upsert({
            where: { employeeId_courseId: { employeeId: emp.id, courseId: wsCourse!.id } },
            create: {
              workspaceId: ctx.workspaceId,
              employeeId: emp.id,
              courseId: wsCourse!.id,
              status: "ASSIGNED",
              dueDate: due,
              assignedReason: d.reason || "Required certification",
            },
            update: {
              status: "ASSIGNED",
              dueDate: due,
              assignedReason: d.reason || "Required certification",
              completedAt: null,
              certificateCode: null,
              expiresAt: null,
            },
          });
          await writeAudit(tx, {
            workspaceId: ctx.workspaceId,
            actorName: ctx.user.name,
            actionType: "CERTIFY_REQUIRED",
            targetType: "Employee",
            targetId: emp.id,
            summary: `Required ${cert.title} (OnboardOps Certify) for ${emp.staffCode} ${emp.fullName}`,
            metadata: { certSlug: cert.slug, courseId: wsCourse!.id },
          });
          await notifyEmployee(tx, ctx.workspaceId, emp.id, {
            title: `Certification required: ${cert.title}`,
            body: `Complete free at /certify/course/${cert.slug} and submit your certificate token.`,
            href: `/app/training/course/${wsCourse!.id}`,
          });
        });

        const msg = emails.certifyGroupAssignment({
          recipientName: emp.fullName,
          managerName: ctx.user.name,
          organization: ctx.workspace.name,
          courseTitle: cert.title,
          courseSlug: cert.slug,
          dueDate: due.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
        });
        await sendEmail(emp.email, msg.subject, msg.text, {
          html: msg.html,
          workspaceId: ctx.workspaceId,
          workspaceName: ctx.workspace.name,
          kind: "training",
        }).catch(() => {});
        assignedCount++;
      }
    }

    revalidatePath("/app/training");
    return { coursesConfigured, assignedCount };
  });
}

export async function submitCertifyTokenAction(workspaceCourseId: string, rawInput: string) {
  return run(async () => {
    const ctx = await requireWorkspaceRole(ALL_ROLES);
    if (!ctx.profile) throw new Error("Join the workspace roster before submitting a certification.");

    const wsCourse = await prisma.course.findFirst({
      where: { id: workspaceCourseId, workspaceId: ctx.workspaceId },
      select: { id: true, title: true, category: true },
    });
    if (!wsCourse) throw new Error("Course not found.");

    const token = extractToken(rawInput);
    const verified = token ? verifyCertificateToken(token) : { valid: false as const };
    if (!verified.valid) {
      throw new Error("Invalid certificate token or link. Paste the full /certify/certificate?token=... URL.");
    }

    const cert = COURSES.find((c) => c.slug === verified.payload.courseSlug);
    if (!cert) throw new Error("Unrecognized certification course.");

    if (wsCourse.category === "OnboardOps Certify" && !wsCourse.title.startsWith(cert.title)) {
      throw new Error(`This requirement is for ${wsCourse.title.replace(" (Certify)", "")}, but the token is for ${cert.title}.`);
    }

    const expiresAt = new Date(verified.payload.expiresAt);
    if (expiresAt.getTime() <= Date.now()) {
      throw new Error("That certificate is expired. Renew it free at /certify before submitting.");
    }

    const issuedAt = new Date(verified.payload.issuedAt);
    await prisma.$transaction(async (tx) => {
      await tx.courseEnrollment.upsert({
        where: { employeeId_courseId: { employeeId: ctx.profile!.id, courseId: wsCourse.id } },
        create: {
          workspaceId: ctx.workspaceId,
          employeeId: ctx.profile!.id,
          courseId: wsCourse.id,
          status: "PASSED",
          completedAt: issuedAt,
          expiresAt,
          certificateCode: verified.payload.id,
          bestScore: 100,
          assignedReason: "Submitted OnboardOps Certify credential",
        },
        update: {
          status: "PASSED",
          completedAt: issuedAt,
          expiresAt,
          certificateCode: verified.payload.id,
          bestScore: 100,
        },
      });
      await writeAudit(tx, {
        workspaceId: ctx.workspaceId,
        actorName: ctx.user.name,
        actionType: "CERTIFY_SUBMITTED",
        targetType: "Employee",
        targetId: ctx.profile!.id,
        summary: `Verified ${cert.title} (${verified.payload.id}) for ${ctx.profile!.staffCode}`,
        metadata: { certId: verified.payload.id, certSlug: cert.slug },
      });
    });

    revalidatePath("/app/training");
    revalidatePath(`/app/training/course/${wsCourse.id}`);
    return { certId: verified.payload.id, courseTitle: cert.title };
  });
}

const manualIssueSchema = z.object({
  courseSlug: z.string().min(1, "Select a certification course"),
  employeeId: z.string().trim().optional(),
  recipientName: z.string().trim().optional(),
  recipientEmail: z.string().trim().optional(),
  instructorName: z.string().trim().min(2, "Instructor name must be at least 2 characters"),
  notes: z.string().trim().optional(),
});

export async function manualIssueCertAction(input: unknown) {
  return run(async () => {
    const ctx = await requireWorkspaceRole(MANAGEMENT_ROLES);
    const d = manualIssueSchema.parse(input);

    const course = getCourse(d.courseSlug);
    if (!course) throw new Error("Certification course not found.");

    const instructorName = d.instructorName.trim();
    if (instructorName.length < 2) {
      throw new Error("Instructor name must be at least 2 characters.");
    }

    let finalName = d.recipientName?.trim() || "";
    let finalEmail = d.recipientEmail?.trim() || "";
    let employee: { id: string; fullName: string; email: string; staffCode: string } | null = null;

    if (d.employeeId) {
      employee = await prisma.employeeProfile.findFirst({
        where: { id: d.employeeId, workspaceId: ctx.workspaceId, status: { not: "TERMINATED" } },
        select: { id: true, fullName: true, email: true, staffCode: true },
      });
      if (!employee) throw new Error("Employee not found in this workspace.");
      finalName = employee.fullName;
      finalEmail = employee.email;
    } else if (finalName.length < 2) {
      throw new Error("Recipient name must be at least 2 characters.");
    }

    const { token, payload } = issueCertificateToken(finalName, course.slug, {
      instructor: instructorName,
      handsOn: true,
    });

    if (employee) {
      const courseTitle = `${course.title} (Certify)`;
      let wsCourse = await prisma.course.findFirst({
        where: { workspaceId: ctx.workspaceId, title: courseTitle },
        select: { id: true },
      });

      if (!wsCourse) {
        wsCourse = await prisma.course.create({
          data: {
            workspaceId: ctx.workspaceId,
            title: courseTitle,
            description: `Required OnboardOps Certify credential (${course.standardRef}). Complete free at /certify/course/${course.slug} and submit your certificate token here.`,
            category: "OnboardOps Certify",
            passingScore: course.passPct,
            cooldownMinutes: 0,
            isRemedial: false,
            isPublished: true,
            validityDays: course.validYears * 365,
            defaultDueDays: 14,
          },
          select: { id: true },
        });
      }

      const issuedAt = new Date(payload.issuedAt);
      const expiresAt = new Date(payload.expiresAt);
      const assignedReason = d.notes?.trim() || "Hands-on training verified by instructor";

      await prisma.$transaction(async (tx) => {
        await tx.courseEnrollment.upsert({
          where: { employeeId_courseId: { employeeId: employee!.id, courseId: wsCourse!.id } },
          create: {
            workspaceId: ctx.workspaceId,
            employeeId: employee!.id,
            courseId: wsCourse!.id,
            status: "PASSED",
            completedAt: issuedAt,
            expiresAt,
            certificateCode: payload.id,
            bestScore: 100,
            assignedReason,
          },
          update: {
            status: "PASSED",
            completedAt: issuedAt,
            expiresAt,
            certificateCode: payload.id,
            bestScore: 100,
            assignedReason,
          },
        });
        await writeAudit(tx, {
          workspaceId: ctx.workspaceId,
          actorName: ctx.user.name,
          actionType: "CERTIFY_MANUAL_ISSUE",
          targetType: "Employee",
          targetId: employee!.id,
          summary: `Issued hands-on ${course.title} (${payload.id}) to ${employee!.staffCode} ${employee!.fullName} (Instructor: ${instructorName})`,
          metadata: {
            certId: payload.id,
            certSlug: course.slug,
            courseId: wsCourse!.id,
            instructorName,
            notes: assignedReason,
          },
        });
        await notifyEmployee(tx, ctx.workspaceId, employee!.id, {
          title: `Certificate issued: ${course.title}`,
          body: `Hands-on training verified by ${instructorName}. Certificate ID: ${payload.id}.`,
          href: `/certify/certificate?token=${encodeURIComponent(token)}`,
        });
      });
    }

    let emailSent = false;
    if (finalEmail && z.string().email().safeParse(finalEmail).success) {
      const issuedLong = new Date(payload.issuedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      const expiresLong = new Date(payload.expiresAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      const msg = emails.certifyIssued({
        name: finalName,
        courseTitle: course.title,
        standardRef: course.standardRef,
        certId: payload.id,
        issuedLong,
        expiresLong,
        token,
        score: 100,
      });
      const res = await sendEmail(finalEmail, msg.subject, msg.text, {
        html: msg.html,
        workspaceId: ctx.workspaceId,
        workspaceName: ctx.workspace.name,
        kind: "certify",
      }).catch(() => ({ ok: false }));
      emailSent = res.ok;
    }

    revalidatePath("/app/training");
    revalidatePath("/app/training/instructor");

    const enc = encodeURIComponent(token);
    return {
      certId: payload.id,
      token,
      certificateUrl: `/certify/certificate?token=${enc}`,
      pdfUrl: `/api/certify/certificate/pdf?token=${enc}`,
      emailSent,
    };
  });
}
