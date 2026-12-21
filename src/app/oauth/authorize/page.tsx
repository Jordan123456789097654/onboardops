import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { resolvePlatformRole } from "@/lib/platform-role";
import { isAllowedAppRedirectUri, signAppSsoToken } from "@/lib/sso-app";
import { Brand, ThemeToggle } from "@/components/ui";
import { AuthorizeClient } from "./authorize-client";

export const dynamic = "force-dynamic";

type SearchParams = {
  redirect_uri?: string;
  state?: string;
  client_id?: string;
  app_name?: string;
};

export default async function OAuthAuthorizePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const redirectUri = typeof searchParams.redirect_uri === "string" ? searchParams.redirect_uri.trim() : "";
  const state = typeof searchParams.state === "string" ? searchParams.state : "";
  const clientId =
    typeof searchParams.client_id === "string" && searchParams.client_id.trim()
      ? searchParams.client_id.trim()
      : "bratlab";
  const appName =
    typeof searchParams.app_name === "string" && searchParams.app_name.trim()
      ? searchParams.app_name.trim()
      : "BratLab Studio";

  if (!isAllowedAppRedirectUri(redirectUri)) {
    return (
      <div className="flex min-h-screen flex-col bg-surface p-4">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label="OnboardOps home">
            <Brand />
          </Link>
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-md rounded-xl border border-line bg-bg p-6 shadow-sm">
            <Brand size={22} />
            <h1 className="mt-4 text-xl font-semibold tracking-tight">Invalid redirect URI</h1>
            <p className="mt-2 text-[13px] text-soft">
              The authorization request is missing a valid <code className="mono">redirect_uri</code>. Only{" "}
              <code className="mono">https:</code>, <code className="mono">http://localhost</code>, and{" "}
              <code className="mono">http://127.0.0.1</code> callback URLs are permitted.
            </p>
            <Link
              href="/"
              className="mt-5 inline-flex items-center justify-center rounded-lg border border-line px-4 py-2 text-sm font-medium transition-colors hover:bg-surface"
            >
              Return to OnboardOps
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const nextParams = new URLSearchParams({
    client_id: clientId,
    app_name: appName,
    redirect_uri: redirectUri,
    state,
  });
  const loginUrl = `/login?next=${encodeURIComponent(`/oauth/authorize?${nextParams.toString()}`)}`;

  const user = await getCurrentUser();
  if (!user) {
    redirect(loginUrl);
  }

  const effectiveRole =
    resolvePlatformRole({
      email: user.email,
      platformRole: user.platformRole,
      emailVerifiedAt: user.emailVerifiedAt,
    }) ?? "";

  const token = await signAppSsoToken({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: effectiveRole,
    clientId,
  });

  const callback = new URL(redirectUri);
  callback.searchParams.set("token", token);
  if (state) {
    callback.searchParams.set("state", state);
  }

  return (
    <AuthorizeClient
      appName={appName}
      userName={user.name}
      userEmail={user.email}
      callbackUrl={callback.toString()}
      switchAccountUrl={loginUrl}
    />
  );
}
