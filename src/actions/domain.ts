"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { writeAudit } from "@/lib/audit";
import { requireWorkspaceRole, ADMIN_ROLES } from "@/lib/rbac";
import { connectDomain, refreshDomain, removeDomain, validateDomain, type DomainDetails } from "@/lib/vercel-domains";
import { run } from "./_util";

const statusOf = (d: DomainDetails) => (d.verified && !d.misconfigured ? "VERIFIED" : "PENDING");

export async function connectDomainAction(_input: unknown) {
  return run(async () => {
    await requireWorkspaceRole(ADMIN_ROLES);
    throw new Error("Custom domains are currently disabled. Use your onboardops.org/<workspace> link instead.");
  });
}

export async function checkDomainAction() {
  return run(async () => {
    const ctx = await requireWorkspaceRole(ADMIN_ROLES);
    const domain = ctx.workspace.customDomain;
    if (!domain) throw new Error("No custom domain to check.");
    const details = await refreshDomain(domain, ctx.workspace.domainDetails as Partial<DomainDetails> | undefined);
    const status = details.error ? "ERROR" : statusOf(details);
    await prisma.workspace.update({ where: { id: ctx.workspaceId }, data: { domainStatus: status, domainCheckedAt: new Date(), domainDetails: details as object } });
    revalidatePath("/app", "layout");
    return { status, error: details.error };
  });
}

export async function removeDomainAction() {
  return run(async () => {
    const ctx = await requireWorkspaceRole(ADMIN_ROLES);
    const domain = ctx.workspace.customDomain;
    if (!domain) throw new Error("No custom domain to remove.");
    const r = await removeDomain(domain);
    if (!r.ok) throw new Error(`Vercel could not remove the domain: ${r.error ?? "unknown error"}`);
    await prisma.$transaction(async (tx) => {
      await tx.workspace.update({ where: { id: ctx.workspaceId }, data: { customDomain: null, domainStatus: "NONE", domainCheckedAt: null, domainDetails: undefined } });
      await writeAudit(tx, { workspaceId: ctx.workspaceId, actorMemberId: ctx.id, actorName: ctx.user.name, actionType: "DOMAIN_REMOVED", targetType: "Workspace", targetId: ctx.workspaceId, summary: `Custom domain ${domain} removed` });
    });
    revalidatePath("/app", "layout");
    return undefined;
  });
}
