import { AuthForm } from "../auth-form";
import { OAUTH_ERRORS, configuredProviders } from "@/lib/oauth";
import { SSO_ERRORS } from "@/lib/sso";
import { getShutdownCached } from "@/lib/shutdown";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in" };
export default async function Page({ searchParams }: { searchParams: { oauth_error?: string; sso_error?: string; next?: string } }) {
  const shutdown = await getShutdownCached();
  return (
    <AuthForm
      mode="login"
      providers={configuredProviders()}
      oauthError={searchParams.sso_error ? SSO_ERRORS[searchParams.sso_error] ?? SSO_ERRORS.exchange : searchParams.oauth_error ? OAUTH_ERRORS[searchParams.oauth_error] ?? OAUTH_ERRORS.exchange : undefined}
      shutdownEnabled={shutdown.enabled}
      nextPath={searchParams.next}
    />
  );
}
