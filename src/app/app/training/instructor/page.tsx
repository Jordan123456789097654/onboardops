import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole, MANAGEMENT_ROLES } from "@/lib/rbac";
import { PageHeader } from "@/components/ui";
import { InstructorClient } from "./instructor-client";

export const metadata = { title: "Instructor & Hands-On Hub" };
export const dynamic = "force-dynamic";

export default async function InstructorHubPage() {
  const ctx = await requirePageRole(MANAGEMENT_ROLES);
  const employees = await prisma.employeeProfile.findMany({
    where: { workspaceId: ctx.workspaceId, status: { not: "TERMINATED" } },
    orderBy: { staffCode: "asc" },
    select: { id: true, staffCode: true, fullName: true, email: true },
  });

  return (
    <>
      <PageHeader
        title="Instructor & Hands-On Hub"
        sub="Download ~30-page employer instructor manuals, review training equipment, and issue verified hands-on certificates."
      >
        <Link href="/app/training" className="btn">
          Back to training
        </Link>
      </PageHeader>
      <InstructorClient employees={employees} defaultInstructor={ctx.user.name} />
    </>
  );
}
