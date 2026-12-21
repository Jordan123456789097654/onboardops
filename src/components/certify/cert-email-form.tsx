"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export function CertEmailForm({
  token,
  mode = "certificate",
}: {
  token: string;
  mode?: "certificate" | "verification";
}) {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const label =
    mode === "verification"
      ? "Email an official verification receipt"
      : "Email a copy of this certificate";
  const buttonLabel = mode === "verification" ? "Email receipt" : "Email certificate";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSentTo(null);
    setSending(true);
    try {
      const res = await fetch("/api/certify/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: mode, token, email: email.trim() }),
      });
      const data = (await res.json()) as { ok?: boolean; sentTo?: string; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Could not send email.");
      } else {
        setSentTo(data.sentTo || email.trim());
        setEmail("");
      }
    } catch {
      setError("Network error while sending email.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="no-print card mt-6 p-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor={`cert-email-${mode}`} className="label flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5 text-accent" />
            {label}
          </label>
          <input
            id={`cert-email-${mode}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="input"
          />
        </div>
        <button type="submit" disabled={sending} className="btn-primary !h-8 shrink-0 px-4">
          {sending ? "Sending..." : buttonLabel}
        </button>
      </form>
      {sentTo && (
        <p className="mt-2 flex items-center gap-1.5 text-[12px] font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Email sent to {sentTo}.
        </p>
      )}
      {error && (
        <p className="mt-2 text-[12px] text-rose-600 dark:text-rose-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
