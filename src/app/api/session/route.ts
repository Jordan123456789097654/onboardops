import { cookies } from "next/headers";
import { getCurrentUser } from "@/lib/auth";
import { resolvePlatformRole } from "@/lib/platform-role";

export const dynamic = "force-dynamic";

/** Lightweight session probe for client components so layouts stay static/ISR-cacheable. */
export async function GET() {
  if (!cookies().get("oo_session")?.value) {
    return Response.json(
      { signedIn: false, firstName: null, isOwner: false },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  }
  const me = await getCurrentUser().catch(() => null);
  if (!me) {
    return Response.json(
      { signedIn: false, firstName: null, isOwner: false },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  }
  const firstName = me.name?.trim().split(/\s+/)[0] || null;
  const isOwner = !!me.totpEnabledAt && resolvePlatformRole(me) === "OWNER";
  return Response.json(
    { signedIn: true, firstName, isOwner },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
