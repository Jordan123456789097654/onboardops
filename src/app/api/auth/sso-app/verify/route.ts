import { NextResponse } from "next/server";
import { verifyAppSsoToken } from "@/lib/sso-app";

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid or expired token" },
      { status: 401 }
    );
  }

  const token =
    typeof body === "object" && body !== null && "token" in body && typeof (body as { token?: unknown }).token === "string"
      ? (body as { token: string }).token
      : "";

  if (!token) {
    return NextResponse.json(
      { ok: false, error: "Invalid or expired token" },
      { status: 401 }
    );
  }

  const payload = await verifyAppSsoToken(token);
  if (!payload) {
    return NextResponse.json(
      { ok: false, error: "Invalid or expired token" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    ok: true,
    user: {
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      platformRole: payload.role || null,
    },
  });
}
