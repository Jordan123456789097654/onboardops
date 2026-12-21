import { NextResponse } from "next/server";
import { getStaff, SUPPORT_STAFF } from "@/lib/platform";
import {
  DEFAULT_SHUTDOWN_STATE,
  getShutdownState,
  setShutdownState,
  type ShutdownState,
} from "@/lib/shutdown";

export const dynamic = "force-dynamic";

export async function GET() {
  const staff = await getStaff();
  if (!staff || !SUPPORT_STAFF.includes(staff.role)) {
    return new Response("Forbidden", { status: 403 });
  }
  const state = await getShutdownState();
  return NextResponse.json(state, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const staff = await getStaff();
  if (!staff || !SUPPORT_STAFF.includes(staff.role)) {
    return new Response("Forbidden", { status: 403 });
  }

  let body: (Partial<ShutdownState> & { resetToDefault?: boolean }) | null = null;
  try {
    body = (await req.json()) as Partial<ShutdownState> & { resetToDefault?: boolean };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const actor = staff.email || staff.name;
  const patch: Partial<ShutdownState> = body.resetToDefault
    ? {
        badge: DEFAULT_SHUTDOWN_STATE.badge,
        title: DEFAULT_SHUTDOWN_STATE.title,
        subtitle: DEFAULT_SHUTDOWN_STATE.subtitle,
        letter: DEFAULT_SHUTDOWN_STATE.letter,
        infraNote: DEFAULT_SHUTDOWN_STATE.infraNote,
        gratitudeNote: DEFAULT_SHUTDOWN_STATE.gratitudeNote,
        exportDeadline: DEFAULT_SHUTDOWN_STATE.exportDeadline,
      }
    : {
        ...(typeof body.enabled === "boolean" ? { enabled: body.enabled } : {}),
        ...(typeof body.badge === "string" ? { badge: body.badge } : {}),
        ...(typeof body.title === "string" ? { title: body.title } : {}),
        ...(typeof body.subtitle === "string" ? { subtitle: body.subtitle } : {}),
        ...(typeof body.letter === "string" ? { letter: body.letter } : {}),
        ...(typeof body.infraNote === "string" ? { infraNote: body.infraNote } : {}),
        ...(typeof body.gratitudeNote === "string" ? { gratitudeNote: body.gratitudeNote } : {}),
        ...(typeof body.exportDeadline === "string" ? { exportDeadline: body.exportDeadline } : {}),
      };

  const updated = await setShutdownState(patch, actor);
  return NextResponse.json(updated, { headers: { "Cache-Control": "no-store" } });
}
