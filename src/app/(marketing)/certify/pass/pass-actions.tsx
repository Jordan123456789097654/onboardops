"use client";
import Link from "next/link";
import { ArrowLeft, FileDown, Printer } from "lucide-react";

export function PassActions({ token }: { token: string }) {
  const encoded = encodeURIComponent(token);
  return (
    <div className="no-print mt-4 flex flex-wrap items-center justify-center gap-2">
      <button type="button" onClick={() => window.print()} className="btn-primary flex-1 sm:flex-none">
        <Printer className="h-3.5 w-3.5" /> Print / Save Pass
      </button>
      <a href={`/api/certify/certificate/pdf?token=${encoded}`} className="btn flex-1 sm:flex-none">
        <FileDown className="h-3.5 w-3.5" /> Save PDF
      </a>
      <Link href={`/certify/certificate?token=${encoded}`} className="btn w-full sm:w-auto">
        <ArrowLeft className="h-3.5 w-3.5" /> Full Certificate
      </Link>
    </div>
  );
}
