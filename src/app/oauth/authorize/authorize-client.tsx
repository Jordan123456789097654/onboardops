"use client";

import Link from "next/link";
import { Brand, ThemeToggle } from "@/components/ui";

type AuthorizeClientProps = {
  appName: string;
  userName: string;
  userEmail: string;
  callbackUrl: string;
  switchAccountUrl: string;
};

export function AuthorizeClient({
  appName,
  userName,
  userEmail,
  callbackUrl,
  switchAccountUrl,
}: AuthorizeClientProps) {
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
          <div className="mb-5">
            <Brand size={22} />
            <h1 className="mt-4 text-xl font-semibold tracking-tight">
              Continue to {appName}
            </h1>
            <p className="mt-1 text-[13px] text-soft">
              Sign in with your OnboardOps account to authorize access.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-surface p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-soft">
              Signed in as
            </p>
            <p className="mt-1 text-sm font-medium">{userName}</p>
            <p className="text-[13px] text-soft">{userEmail}</p>
          </div>

          <div className="mt-6 space-y-2.5">
            <a
              href={callbackUrl}
              className="flex w-full items-center justify-center rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              Continue as {userName}
            </a>

            <Link
              href={switchAccountUrl}
              className="flex w-full items-center justify-center rounded-lg border border-line px-4 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
            >
              Use a different account
            </Link>
          </div>

          <p className="mt-5 text-center text-[11px] text-soft">
            You will be redirected back to {appName} after continuing.
          </p>
        </div>
      </div>
    </div>
  );
}
