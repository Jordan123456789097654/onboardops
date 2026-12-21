"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isShutdownExemptPath, type ShutdownState } from "@/lib/shutdown-shared";
import { ShutdownScreen } from "./shutdown-screen";
import { useClientSession } from "./use-session";

export function ShutdownGate({
  state,
  isOwner: isOwnerProp,
  children,
}: {
  state: ShutdownState;
  isOwner: boolean;
  children: React.ReactNode;
}) {
  const session = useClientSession();
  const isOwner = isOwnerProp || session.isOwner;
  const pathname = usePathname() || "/";
  const blocked = state.enabled && !isShutdownExemptPath(pathname);

  useEffect(() => {
    if (!blocked) return;
    document.title = "Thank You for Using OnboardOps · Platform Sunset";
  }, [blocked]);

  if (blocked) {
    return <ShutdownScreen state={state} isOwner={isOwner} />;
  }

  return <>{children}</>;
}
