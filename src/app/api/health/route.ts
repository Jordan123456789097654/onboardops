import { getShutdownCached } from "@/lib/shutdown";
import { GET as statusGet, HEAD as statusHead } from "../status/route";

export const dynamic = "force-dynamic";

const SHUTDOWN_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate",
  "Access-Control-Allow-Origin": "*",
};

async function isShutdownActive(): Promise<boolean> {
  if (process.env.SITE_SHUTDOWN === "false") return false;
  const state = await getShutdownCached();
  return state.enabled;
}

export async function GET() {
  if (await isShutdownActive()) {
    return Response.json(
      { ok: true, mode: "shutdown", certify: "up" },
      { status: 200, headers: SHUTDOWN_HEADERS },
    );
  }
  return statusGet();
}

export async function HEAD() {
  if (await isShutdownActive()) {
    return new Response(null, { status: 200, headers: SHUTDOWN_HEADERS });
  }
  return statusHead();
}
