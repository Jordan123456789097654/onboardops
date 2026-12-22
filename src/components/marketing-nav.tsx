"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Menu from "@radix-ui/react-dropdown-menu";
import { ArrowRight, ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { Brand, ThemeToggle } from "./ui";
import { ScrollProgress, useScrolled } from "./motion";
import { cn } from "@/lib/utils";
import { useClientSession } from "./use-session";

const main = [
  { href: "/why", label: "Why OnboardOps" },
  { href: "/features", label: "Product" },
  { href: "/solutions", label: "Solutions" },
  { href: "/certify", label: "Certify" },
  { href: "/pricing", label: "Pricing" },
  { href: "/careers", label: "Careers" },
];
const more = [
  { href: "/tools", label: "Free tools", hint: "Discipline, policy, and handbook tools" },
  { href: "/security", label: "Security", hint: "How records are protected" },
  { href: "/support", label: "Help center", hint: "Guides and support" },
  { href: "/changelog", label: "Changelog", hint: "What's new" },
  { href: "/faq", label: "FAQ", hint: "Common questions" },
  { href: "/about", label: "About", hint: "Who we are" },
];

const certifyNav = [
  { href: "/certify", label: "Courses" },
  { href: "/certify/flashcards", label: "Flashcards" },
  { href: "/certify/scenarios", label: "Scenarios" },
  { href: "/certify/blog", label: "Blog" },
  { href: "/certify/standards", label: "Standards" },
  { href: "/certify/verify", label: "Verify" },
];

export function MarketingNav({ signedIn: signedInProp, shutdownEnabled = false }: { signedIn: boolean; shutdownEnabled?: boolean }) {
  const session = useClientSession();
  const signedIn = signedInProp || session.signedIn;
  const path = usePathname();
  const scrolled = useScrolled(8);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);

  if (shutdownEnabled) {
    const certifyLink = (l: { href: string; label: string }) => {
      const active = l.href === "/certify" ? path === "/certify" : path === l.href || path.startsWith(l.href + "/");
      return (
        <Link key={l.href} href={l.href} className={cn("relative rounded-md px-2.5 py-1.5 transition-colors hover:text-ink", active ? "font-medium text-ink" : "text-soft")}>
          {l.label}
          <span className={cn("absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left rounded bg-accent transition-transform duration-300", active ? "scale-x-100" : "scale-x-0")} />
        </Link>
      );
    };
    return (
      <header className={cn("sticky top-0 z-40 border-b bg-canvas transition-[box-shadow,border-color,background-color] duration-300", scrolled ? "border-line shadow-[0_8px_24px_-16px_rgba(9,9,11,0.25)]" : "border-transparent")}>
        <ScrollProgress />
        <div className={cn("mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-[height] duration-300", scrolled ? "h-14" : "h-16")}>
          <Link href="/certify" aria-label="OnboardOps Certify home" className="inline-flex items-center gap-2">
            <Brand intro />
            <span className="rounded-full border border-line bg-muted px-2 py-0.5 text-[11px] font-medium text-soft">Certify</span>
          </Link>
          <nav className="hidden items-center gap-1 text-[13px] lg:flex" aria-label="Certify">
            {certifyNav.map(certifyLink)}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {signedIn ? (
              <Link href="/account" className="btn hidden sm:inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Signed in{session.firstName ? ` as ${session.firstName}` : ""}
              </Link>
            ) : (
              <>
                <Link href="/login" className="btn hidden sm:inline-flex">Sign in</Link>
                <Link href="/account" className="btn hidden sm:inline-flex">Account</Link>
              </>
            )}
            <Link href="/app/overview" className="btn-primary hidden sm:inline-flex">Export Data</Link>
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger className="btn !px-2 lg:hidden" aria-label="Open menu"><MenuIcon className="h-4 w-4" /></Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="dlg-overlay fixed inset-0 z-50 bg-black/40" />
                <Dialog.Content aria-describedby={undefined} className="dlg-drawer fixed right-0 top-0 z-50 flex h-full w-72 flex-col overflow-y-auto border-l border-line bg-surface p-4">
                  <div className="mb-4 flex items-center justify-between"><Dialog.Title className="font-semibold">Menu</Dialog.Title><Dialog.Close className="btn !px-2" aria-label="Close"><X className="h-4 w-4" /></Dialog.Close></div>
                  <nav className="flex flex-col gap-1 text-sm">{certifyNav.map((l, i) => <Link key={l.href} href={l.href} style={{ "--i": i } as React.CSSProperties} className="anim-fade-up rounded-md px-2 py-2 hover:bg-muted">{l.label}</Link>)}</nav>
                  <div className="mt-auto flex flex-col gap-2 pt-4">
                    {!signedIn && <Link href="/login" className="btn">Sign in</Link>}
                    <Link href="/account" className="btn">Account</Link>
                    <Link href="/app/overview" className="btn-primary">Export Data</Link>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
    );
  }

  const inMore = more.some((m) => path === m.href || path.startsWith(m.href + "/"));
  const cta = <Link href={signedIn ? "/app/overview" : "/register"} className="btn-primary group">Open Web App<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" /></Link>;
  const link = (l: { href: string; label: string }) => {
    const active = path === l.href || (l.href === "/certify" && path.startsWith("/certify"));
    return (
      <Link key={l.href} href={l.href} className={cn("relative rounded-md px-2.5 py-1.5 transition-colors hover:text-ink", active ? "font-medium text-ink" : "text-soft")}>
        {l.label}
        <span className={cn("absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left rounded bg-accent transition-transform duration-300", active ? "scale-x-100" : "scale-x-0")} />
      </Link>
    );
  };
  return (
    <header className={cn("sticky top-0 z-40 border-b bg-canvas transition-[box-shadow,border-color,background-color] duration-300", scrolled ? "border-line shadow-[0_8px_24px_-16px_rgba(9,9,11,0.25)]" : "border-transparent")}>
      <ScrollProgress />
      <div className={cn("mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 transition-[height] duration-300", scrolled ? "h-14" : "h-16")}>
        <Link href="/" aria-label="OnboardOps home"><Brand intro /></Link>
        <nav className="hidden items-center gap-1 text-[13px] lg:flex" aria-label="Primary">
          {main.map(link)}
          <Menu.Root>
            <Menu.Trigger className={cn("flex items-center gap-1 rounded-md px-2.5 py-1.5 outline-none transition-colors hover:text-ink data-[state=open]:text-ink", inMore ? "font-medium text-ink" : "text-soft")}>Resources <ChevronDown className="h-3.5 w-3.5" /></Menu.Trigger>
            <Menu.Portal>
              <Menu.Content align="start" sideOffset={8} className="dlg-palette z-[70] w-64 !translate-x-0 overflow-hidden rounded-xl border border-line bg-surface p-1.5 shadow-2xl" style={{ animationName: "fade-up" }}>
                {more.map((m) => <Menu.Item key={m.href} asChild><Link href={m.href} className="block rounded-md px-3 py-2 outline-none data-[highlighted]:bg-muted"><div className="text-[13px] font-medium">{m.label}</div><div className="text-xs text-soft">{m.hint}</div></Link></Menu.Item>)}
              </Menu.Content>
            </Menu.Portal>
          </Menu.Root>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {!signedIn && <Link href="/login" className="btn hidden sm:inline-flex">Sign in</Link>}
          <span className="hidden sm:block">{cta}</span>
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger className="btn !px-2 lg:hidden" aria-label="Open menu"><MenuIcon className="h-4 w-4" /></Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dlg-overlay fixed inset-0 z-50 bg-black/40" />
              <Dialog.Content aria-describedby={undefined} className="dlg-drawer fixed right-0 top-0 z-50 flex h-full w-72 flex-col overflow-y-auto border-l border-line bg-surface p-4">
                <div className="mb-4 flex items-center justify-between"><Dialog.Title className="font-semibold">Menu</Dialog.Title><Dialog.Close className="btn !px-2" aria-label="Close"><X className="h-4 w-4" /></Dialog.Close></div>
                <nav className="flex flex-col gap-1 text-sm">{[...main, ...more].map((l, i) => <Link key={l.href} href={l.href} style={{ "--i": i } as React.CSSProperties} className="anim-fade-up rounded-md px-2 py-2 hover:bg-muted">{l.label}</Link>)}</nav>
                <div className="mt-auto flex flex-col gap-2 pt-4">{!signedIn && <Link href="/login" className="btn">Sign in</Link>}{cta}</div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
