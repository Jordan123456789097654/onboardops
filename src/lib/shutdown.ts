import { prisma } from "./prisma";
import { kenerCall, kenerConfigured } from "./kener";
import {
  DEFAULT_SHUTDOWN_STATE,
  daysUntilExportDeadline,
  isShutdownExemptPath,
  type ShutdownState,
} from "./shutdown-shared";

export {
  DEFAULT_SHUTDOWN_STATE,
  daysUntilExportDeadline,
  isShutdownExemptPath,
  type ShutdownState,
};

export const SHUTDOWN_ROW_ID = "__platform_shutdown__";

function normalizeState(raw: Record<string, unknown> | null | undefined, fallbackUpdatedAt?: string | null): ShutdownState {
  const s = raw ?? {};
  return {
    enabled: typeof s.enabled === "boolean" ? s.enabled : DEFAULT_SHUTDOWN_STATE.enabled,
    badge: typeof s.badge === "string" && s.badge.trim() ? s.badge : DEFAULT_SHUTDOWN_STATE.badge,
    title: typeof s.title === "string" && s.title.trim() ? s.title : DEFAULT_SHUTDOWN_STATE.title,
    subtitle: typeof s.subtitle === "string" && s.subtitle.trim() ? s.subtitle : DEFAULT_SHUTDOWN_STATE.subtitle,
    letter: typeof s.letter === "string" && s.letter.trim() ? s.letter : DEFAULT_SHUTDOWN_STATE.letter,
    infraNote: typeof s.infraNote === "string" && s.infraNote.trim() ? s.infraNote : DEFAULT_SHUTDOWN_STATE.infraNote,
    gratitudeNote: typeof s.gratitudeNote === "string" && s.gratitudeNote.trim() ? s.gratitudeNote : DEFAULT_SHUTDOWN_STATE.gratitudeNote,
    exportDeadline: typeof s.exportDeadline === "string" && s.exportDeadline.trim() ? s.exportDeadline.trim() : DEFAULT_SHUTDOWN_STATE.exportDeadline,
    kenerIncidentId: typeof s.kenerIncidentId === "number" && Number.isFinite(s.kenerIncidentId) ? s.kenerIncidentId : null,
    kenerSyncedAt: typeof s.kenerSyncedAt === "string" ? s.kenerSyncedAt : null,
    updatedBy: typeof s.updatedBy === "string" ? s.updatedBy : null,
    updatedAt: typeof s.updatedAt === "string" ? s.updatedAt : fallbackUpdatedAt ?? null,
  };
}

export async function getShutdownState(): Promise<ShutdownState> {
  try {
    const row = await prisma.jobRun.findUnique({ where: { id: SHUTDOWN_ROW_ID } });
    if (!row) return { ...DEFAULT_SHUTDOWN_STATE };
    const summary = (row.summary ?? {}) as Record<string, unknown>;
    return normalizeState({ enabled: row.ok, ...summary }, row.createdAt.toISOString());
  } catch {
    return { ...DEFAULT_SHUTDOWN_STATE };
  }
}

let cached: { at: number; v: ShutdownState } | null = null;
const CACHE_TTL_MS = 15_000;

export async function getShutdownCached(): Promise<ShutdownState> {
  if (cached && Date.now() - cached.at < CACHE_TTL_MS) return cached.v;
  const v = await getShutdownState();
  cached = { at: Date.now(), v };
  return v;
}

export async function setShutdownState(
  next: Partial<ShutdownState>,
  actor: string,
): Promise<ShutdownState> {
  const prev = await getShutdownState();
  const nowIso = new Date().toISOString();

  const merged: ShutdownState = {
    enabled: typeof next.enabled === "boolean" ? next.enabled : prev.enabled,
    badge: typeof next.badge === "string" && next.badge.trim() ? next.badge.trim() : prev.badge,
    title: typeof next.title === "string" && next.title.trim() ? next.title.trim() : prev.title,
    subtitle: typeof next.subtitle === "string" && next.subtitle.trim() ? next.subtitle.trim() : prev.subtitle,
    letter: typeof next.letter === "string" && next.letter.trim() ? next.letter.trim() : prev.letter,
    infraNote: typeof next.infraNote === "string" && next.infraNote.trim() ? next.infraNote.trim() : prev.infraNote,
    gratitudeNote: typeof next.gratitudeNote === "string" && next.gratitudeNote.trim() ? next.gratitudeNote.trim() : prev.gratitudeNote,
    exportDeadline: typeof next.exportDeadline === "string" && next.exportDeadline.trim() ? next.exportDeadline.trim() : prev.exportDeadline,
    kenerIncidentId: prev.kenerIncidentId,
    kenerSyncedAt: prev.kenerSyncedAt,
    updatedBy: actor,
    updatedAt: nowIso,
  };

  if (kenerConfigured()) {
    try {
      if (merged.enabled && (!prev.enabled || !prev.kenerIncidentId)) {
        const res = await kenerCall("POST", "/incidents", {
          title: "OnboardOps Platform Sunset — Main App Shut Down (Certify Remains Active)",
          start_date_time: Math.floor(Date.now() / 1000),
          impact: "MAJOR",
          status: "downtime",
        });
        if (res.ok) {
          const createdId = Number(res.json?.incident?.id ?? res.json?.id);
          if (Number.isFinite(createdId) && createdId > 0) {
            merged.kenerIncidentId = createdId;
          }
          merged.kenerSyncedAt = new Date().toISOString();
        }
      } else if (!merged.enabled && prev.kenerIncidentId) {
        const res = await kenerCall("PATCH", `/incidents/${prev.kenerIncidentId}`, {
          state: "RESOLVED",
        });
        if (res.ok) {
          merged.kenerIncidentId = null;
          merged.kenerSyncedAt = new Date().toISOString();
        }
      }
    } catch {
      // Kener sync failures must not block saving shutdown state
    }
  }

  cached = null;
  await prisma.jobRun.upsert({
    where: { id: SHUTDOWN_ROW_ID },
    create: {
      id: SHUTDOWN_ROW_ID,
      name: "platform:shutdown",
      ok: merged.enabled,
      summary: merged,
      durationMs: 0,
    },
    update: {
      ok: merged.enabled,
      summary: merged,
    },
  });

  cached = { at: Date.now(), v: merged };
  return merged;
}
