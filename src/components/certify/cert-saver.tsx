"use client";

import { useEffect } from "react";

export const CERT_WALLET_KEY = "oo-cert-wallet";
const MAX_WALLET_CERTS = 50;

export type SavedCertificate = {
  id: string;
  name: string;
  courseSlug: string;
  courseTitle: string;
  issuedAt: string;
  expiresAt: string;
  token: string;
};

export function readCertWallet(): SavedCertificate[] {
  try {
    const raw = window.localStorage.getItem(CERT_WALLET_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedCertificate =>
        Boolean(
          item &&
            typeof item.id === "string" &&
            typeof item.name === "string" &&
            typeof item.courseSlug === "string" &&
            typeof item.courseTitle === "string" &&
            typeof item.issuedAt === "string" &&
            typeof item.expiresAt === "string" &&
            typeof item.token === "string"
        )
    );
  } catch {
    return [];
  }
}

export function writeCertWallet(items: SavedCertificate[]): void {
  try {
    window.localStorage.setItem(
      CERT_WALLET_KEY,
      JSON.stringify(items.slice(0, MAX_WALLET_CERTS))
    );
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export function CertSaver({
  id,
  name,
  courseSlug,
  courseTitle,
  issuedAt,
  expiresAt,
  token,
}: SavedCertificate) {
  useEffect(() => {
    const current = readCertWallet();
    const entry: SavedCertificate = {
      id,
      name,
      courseSlug,
      courseTitle,
      issuedAt,
      expiresAt,
      token,
    };
    const next = [entry, ...current.filter((item) => item.id !== id)].slice(
      0,
      MAX_WALLET_CERTS
    );
    writeCertWallet(next);
  }, [id, name, courseSlug, courseTitle, issuedAt, expiresAt, token]);

  return null;
}
