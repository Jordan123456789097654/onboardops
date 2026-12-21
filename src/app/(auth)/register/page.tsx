import { AuthForm } from "../auth-form";
import { OAUTH_ERRORS, configuredProviders } from "@/lib/oauth";
import { getShutdownCached } from "@/lib/shutdown";

export const dynamic = "force-dynamic";
export const metadata = { title: "Create a workspace" };
export default async function Page({ searchParams }: { searchParams: { oauth_error?: string } }) {
  const shutdown = await getShutdownCached();
  return (
    <AuthForm
      mode="register"
      providers={configuredProviders()}
      oauthError={searchParams.oauth_error ? OAUTH_ERRORS[searchParams.oauth_error] ?? OAUTH_ERRORS.exchange : undefined}
      shutdownEnabled={shutdown.enabled}
    />
  );
}
