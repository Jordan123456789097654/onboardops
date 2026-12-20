"use client";
import { useEffect, useState } from "react";

export type ClientSession = {
  signedIn: boolean;
  firstName: string | null;
  isOwner: boolean;
};

const EMPTY: ClientSession = { signedIn: false, firstName: null, isOwner: false };
let inflight: Promise<ClientSession> | null = null;
let cached: ClientSession | null = null;

function loadSession(): Promise<ClientSession> {
  if (cached) return Promise.resolve(cached);
  if (!inflight) {
    inflight = fetch("/api/session", { credentials: "same-origin" })
      .then((r) => (r.ok ? (r.json() as Promise<ClientSession>) : EMPTY))
      .then((s) => {
        cached = s;
        return s;
      })
      .catch(() => EMPTY)
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

export function useClientSession(): ClientSession {
  const [session, setSession] = useState<ClientSession>(cached ?? EMPTY);
  useEffect(() => {
    let active = true;
    loadSession().then((s) => {
      if (active) setSession(s);
    });
    return () => {
      active = false;
    };
  }, []);
  return session;
}
