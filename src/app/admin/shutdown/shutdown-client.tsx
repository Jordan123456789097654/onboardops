"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, RotateCcw, Save } from "lucide-react";
import type { ShutdownState } from "@/lib/shutdown";

export function ShutdownClient({
  initial,
  kenerReady,
  statusPageUrl,
}: {
  initial: ShutdownState;
  kenerReady: boolean;
  statusPageUrl: string;
}) {
  const [state, setState] = useState<ShutdownState>(initial);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  async function save(patch?: Partial<ShutdownState> & { resetToDefault?: boolean }) {
    const isReset = !!patch?.resetToDefault;
    if (isReset) setResetting(true);
    else setSaving(true);
    setFeedback(null);

    try {
      const payload = patch ?? {
        enabled: state.enabled,
        badge: state.badge,
        title: state.title,
        subtitle: state.subtitle,
        letter: state.letter,
        infraNote: state.infraNote,
        gratitudeNote: state.gratitudeNote,
        exportDeadline: state.exportDeadline,
      };
      const res = await fetch("/api/admin/shutdown", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => null)) as (ShutdownState & { error?: string }) | null;
      if (!res.ok || !json) {
        setFeedback({ kind: "err", text: json?.error || `Save failed (HTTP ${res.status})` });
        return;
      }
      setState(json);
      setFeedback({
        kind: "ok",
        text: isReset ? "Reset to default farewell copy and saved." : "Shutdown settings saved.",
      });
    } catch (e) {
      setFeedback({ kind: "err", text: e instanceof Error ? e.message : "Network error" });
    } finally {
      setSaving(false);
      setResetting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface p-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                state.enabled
                  ? "bg-rose-500/15 text-rose-400 border border-rose-500/30"
                  : "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
              }`}
            >
              {state.enabled ? (
                <>
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Shutdown Active
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Shutdown Off (Live)
                </>
              )}
            </span>
            <span className="text-xs text-soft">
              Export deadline: <span className="mono text-ink">{state.exportDeadline}</span>
            </span>
          </div>
          <p className="text-sm text-soft">
            When enabled, marketing pages display the farewell letter, workspace mutations in{" "}
            <code className="mono text-xs">/app</code> are blocked, and non-exempt API routes return 503.
            OnboardOps Certify remains live.
          </p>
        </div>

        <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-bg px-4 py-2.5">
          <input
            type="checkbox"
            checked={state.enabled}
            onChange={(e) => {
              const nextEnabled = e.target.checked;
              setState((prev) => ({ ...prev, enabled: nextEnabled }));
              void save({ enabled: nextEnabled });
            }}
            className="h-4 w-4 accent-rose-500"
            disabled={saving || resetting}
          />
          <span className="text-sm font-medium text-ink">
            {state.enabled ? "Enabled" : "Disabled"}
          </span>
        </label>
      </div>

      <div className="rounded-xl border border-line bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-ink">Kener Status Page Sync</h2>
            <p className="mt-0.5 text-xs text-soft">
              {kenerReady
                ? state.kenerIncidentId
                  ? `Active Kener incident #${state.kenerIncidentId}${
                      state.kenerSyncedAt ? ` · Last synced ${new Date(state.kenerSyncedAt).toLocaleString()}` : ""
                    }`
                  : state.kenerSyncedAt
                    ? `Resolved · Last synced ${new Date(state.kenerSyncedAt).toLocaleString()}`
                    : "No Kener sunset incident currently open."
                : "KENER_API_KEY is not configured — Kener sync is skipped."}
            </p>
          </div>
          <a
            href={statusPageUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink hover:bg-bg"
          >
            Open Status Page
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
        {state.updatedAt && (
          <p className="mt-3 border-t border-line pt-3 text-xs text-soft">
            Last updated {new Date(state.updatedAt).toLocaleString()}
            {state.updatedBy ? ` by ${state.updatedBy}` : ""}.
          </p>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void save();
        }}
        className="space-y-4 rounded-xl border border-line bg-surface p-5"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-soft">Badge</span>
            <input
              type="text"
              value={state.badge}
              onChange={(e) => setState((prev) => ({ ...prev, badge: e.target.value }))}
              className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-soft">Export Deadline (YYYY-MM-DD)</span>
            <input
              type="text"
              value={state.exportDeadline}
              onChange={(e) => setState((prev) => ({ ...prev, exportDeadline: e.target.value }))}
              className="mono w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent"
            />
          </label>
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-soft">Title</span>
          <input
            type="text"
            value={state.title}
            onChange={(e) => setState((prev) => ({ ...prev, title: e.target.value }))}
            className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-soft">Subtitle</span>
          <textarea
            rows={2}
            value={state.subtitle}
            onChange={(e) => setState((prev) => ({ ...prev, subtitle: e.target.value }))}
            className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-soft">Farewell Letter</span>
          <textarea
            rows={8}
            value={state.letter}
            onChange={(e) => setState((prev) => ({ ...prev, letter: e.target.value }))}
            className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-soft">Why We Are Shutting Down</span>
          <textarea
            rows={4}
            value={state.infraNote}
            onChange={(e) => setState((prev) => ({ ...prev, infraNote: e.target.value }))}
            className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-soft">Gratitude Note</span>
          <textarea
            rows={3}
            value={state.gratitudeNote}
            onChange={(e) => setState((prev) => ({ ...prev, gratitudeNote: e.target.value }))}
            className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm text-ink outline-none focus:border-accent"
          />
        </label>

        {feedback && (
          <div
            className={`rounded-lg border px-3.5 py-2 text-sm ${
              feedback.kind === "ok"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                : "border-rose-500/30 bg-rose-500/10 text-rose-400"
            }`}
          >
            {feedback.text}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => void save({ resetToDefault: true })}
            disabled={saving || resetting}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 text-sm font-medium text-ink hover:bg-bg disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" />
            {resetting ? "Resetting..." : "Reset to Default Farewell Copy"}
          </button>

          <button
            type="submit"
            disabled={saving || resetting}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
