import { SignJWT, jwtVerify } from "jose";

const secret = () =>
  new TextEncoder().encode(
    process.env.SESSION_SECRET || "dev-only-secret-change-me-please-32chars"
  );

const SSO_APP_PURPOSE = "onboardops-app-sso";

export type AppSsoPayload = {
  sub: string;
  email: string;
  name: string;
  role: string;
  clientId: string;
};

/** Signs a 5-minute HS256 JWT for external app SSO authorization. */
export async function signAppSsoToken(payload: AppSsoPayload): Promise<string> {
  return new SignJWT({
    ...payload,
    purpose: SSO_APP_PURPOSE,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("5m")
    .sign(secret());
}

/** Verifies an external app SSO JWT and returns its payload, or null if invalid/expired. */
export async function verifyAppSsoToken(token: string): Promise<AppSsoPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secret());
    if (payload.purpose !== SSO_APP_PURPOSE) return null;
    if (
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      typeof payload.name !== "string" ||
      typeof payload.role !== "string" ||
      typeof payload.clientId !== "string"
    ) {
      return null;
    }
    return {
      sub: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
      clientId: payload.clientId,
    };
  } catch {
    return null;
  }
}

/** Allows http://localhost:*, http://127.0.0.1:*, or https: redirect URIs. */
export function isAllowedAppRedirectUri(raw: string): boolean {
  if (!raw) return false;
  try {
    const url = new URL(raw);
    if (url.protocol === "https:") return true;
    if (
      url.protocol === "http:" &&
      (url.hostname === "localhost" || url.hostname === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}
