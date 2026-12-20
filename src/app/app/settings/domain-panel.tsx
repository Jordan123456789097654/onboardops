"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Globe } from "lucide-react";
import { checkDomainAction, connectDomainAction, removeDomainAction } from "@/actions/domain";
import { Badge, Field, useAction, useToast } from "@/components/ui";
import type { DomainDetails } from "@/lib/vercel-domains";
import { AddressCard, type Address } from "./address-card";

export function DomainPanel({ address, slug, baseUrl, domain, status, details, vercel }: { address: Address; slug: string; baseUrl: string; domain: string | null; status: string; details: DomainDetails | null; vercel: boolean }) {
  const router = useRouter();
  const toast = useToast();
  const { exec, pending } = useAction();
  const [name, setName] = useState("");
  const copy = (t: string) => { navigator.clipboard?.writeText(t); toast("ok", "Copied"); };
  const staffUrl = `${baseUrl}/${slug}`;
  const defaultCname = "onboardops-jd.netlify.app";
  const defaultA = "75.2.60.5";
  const rows: [string, string, string][] = [];
  if (domain) {
    const isApex = domain.split(".").length <= 2;
    const hostLabel = isApex ? "@" : domain.split(".").slice(0, -2).join(".");
    const cnameVal = details?.cname && !details.cname.includes("vercel-dns") ? details.cname : defaultCname;
    const aVal = details?.a && details.a !== "76.76.21.21" ? details.a : defaultA;
    for (const v of details?.verification ?? []) rows.push([v.type, v.domain, v.value]);
    rows.push(isApex ? ["A", "@", aVal] : ["CNAME", hostLabel, cnameVal]);
  }
  return (
    <div className="space-y-4">
      <div className="card p-4 text-[13px]">
        <h2 className="text-sm font-semibold">Staff sign-in link</h2>
        <p className="mt-1 text-soft">Share this with your team. It opens a sign-in page branded with your company name, for employees of {slug}.</p>
        <div className="mt-2 flex flex-wrap items-center gap-2"><code className="mono rounded-md border border-line bg-muted px-2 py-1 text-xs">{staffUrl}</code><button className="btn" onClick={() => copy(staffUrl)}><Copy className="h-3.5 w-3.5" />Copy</button></div>
      </div>

      <div className="card p-4 text-[13px]">
        <h2 className="flex items-center gap-2 text-sm font-semibold"><Globe className="h-4 w-4" />Custom domain</h2>
        {!domain ? (
          <form className="mt-2 space-y-3" onSubmit={(e) => { e.preventDefault(); exec(() => connectDomainAction({ domain: name }), { success: "Domain added. Now add the DNS records below.", onOk: () => router.refresh() }); }}>
            <p className="text-soft">Put your staff sign-in on your own address, such as <span className="mono">hr.yourcompany.com</span>. Connect it below, then add the DNS record at your domain provider:</p>
            <div className="rounded-md border border-line bg-muted/50 p-3 text-xs space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span><strong>Subdomain</strong> (e.g. <code className="mono">hr.yourcompany.com</code>): <code className="mono">CNAME</code> → <code className="mono">{defaultCname}</code></span>
                <button type="button" className="text-accent underline" onClick={() => copy(defaultCname)}>Copy CNAME</button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span><strong>Root domain</strong> (e.g. <code className="mono">yourcompany.com</code>): <code className="mono">A</code> → <code className="mono">{defaultA}</code></span>
                <button type="button" className="text-accent underline" onClick={() => copy(defaultA)}>Copy IP</button>
              </div>
            </div>
            <Field label="Domain"><input className="input mono" value={name} onChange={(e) => setName(e.target.value)} placeholder="hr.yourcompany.com" /></Field>
            <button className="btn-primary" disabled={pending || name.length < 4}>{pending ? "Connecting…" : "Connect domain"}</button>
            {!vercel && <p className="text-xs text-soft">Automatic host connection is not configured on this server (NETLIFY_AUTH_TOKEN and NETLIFY_SITE_ID), so the domain must also be added as a domain alias in Netlify by the site owner.</p>}
          </form>
        ) : (
          <div className="mt-2 space-y-3">
            <div className="flex flex-wrap items-center gap-2"><span className="mono text-sm font-medium">{domain}</span>{status === "VERIFIED" ? <Badge value="ACTIVE" label="Connected" /> : status === "ERROR" ? <Badge value="FAILED" label="Error" /> : <Badge value="PENDING" label="Waiting for DNS" />}{status === "VERIFIED" && <a className="text-accent underline" href={`https://${domain}`} target="_blank" rel="noreferrer">Open</a>}</div>
            {details?.error && <p className="rounded-md border border-rose-300 bg-rose-50 p-2 text-xs text-rose-900 dark:border-rose-900 dark:bg-rose-950 dark:text-rose-200">{details.error}</p>}
            {status !== "VERIFIED" && (
              <>
                <p className="text-soft">Add these records at your domain provider (where you bought the domain). Changes can take a few minutes to a few hours to spread.</p>
                <div className="overflow-x-auto rounded-md border border-line"><table className="w-full border-collapse text-left text-xs"><thead><tr>{["Type", "Name / host", "Value"].map((h) => <th key={h} className="th !static">{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}><td className="td mono !text-xs">{r[0]}</td><td className="td mono !text-xs">{r[1]}</td><td className="td mono break-all !text-xs">{r[2]} <button className="ml-1 text-accent" onClick={() => copy(r[2])}>copy</button></td></tr>)}</tbody></table></div>
                {details?.manual && <p className="text-xs text-soft">Check runs a DNS lookup. The domain must also be added to the Vercel project; ask the OnboardOps site owner if it is not yet.</p>}
              </>
            )}
            <div className="flex flex-wrap gap-2">
              <button className="btn" disabled={pending} onClick={() => exec(() => checkDomainAction(), { onOk: (r) => { toast(r.status === "VERIFIED" ? "ok" : "error", r.status === "VERIFIED" ? "Domain connected" : r.error ?? "Not connected yet. DNS may still be updating."); router.refresh(); } })}>Check status</button>
              <button className="btn-danger" disabled={pending} onClick={() => { if (confirm(`Remove ${domain}? Staff will need to use the standard sign-in link.`)) exec(() => removeDomainAction(), { success: "Domain removed", onOk: () => router.refresh() }); }}>Remove domain</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
