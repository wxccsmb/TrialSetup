"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { ClientState } from "@/lib/types";
import { SE_CONTACT } from "@/lib/tracks";

type AppShellProps = {
  client: ClientState;
  sidebar: ReactNode;
  children: ReactNode;
};

export function AppShell({ client, sidebar, children }: AppShellProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-full">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="sticky top-0 z-30 border-b border-line bg-navy text-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="trial-sidebar"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
          <Link href="/" className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/70">
              Trial Concierge
            </p>
            <p className="truncate text-base font-semibold">{client.customer}</p>
          </Link>
          <div className="ml-auto hidden items-center gap-4 sm:flex">
            <p className="text-right text-sm text-white/80">
              {client.site}
              <span className="block font-mono text-xs text-white/60">
                {client.trialId}
              </span>
            </p>
            <a
              href={`mailto:${SE_CONTACT.email}`}
              className="rounded-lg bg-white/10 px-3 py-2 text-left text-sm text-white hover:bg-white/15"
            >
              <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">
                Need your SE?
              </span>
              {SE_CONTACT.name}
              <span className="block text-xs text-white/70">{SE_CONTACT.email}</span>
            </a>
          </div>
        </div>
      </header>

      {open && (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-navy/40 lg:hidden"
          aria-label="Close menu overlay"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="mx-auto grid max-w-6xl lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside
          id="trial-sidebar"
          className={`fixed inset-y-0 left-0 z-40 w-[min(20rem,88vw)] overflow-y-auto border-r border-line bg-white px-4 py-5 pt-20 shadow-xl transition-transform lg:static lg:z-0 lg:w-auto lg:translate-x-0 lg:bg-transparent lg:px-4 lg:py-6 lg:pt-6 lg:shadow-none ${
            open ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div onClick={() => setOpen(false)}>{sidebar}</div>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
