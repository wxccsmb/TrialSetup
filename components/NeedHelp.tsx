"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, HelpCircle, X } from "lucide-react";
import type { Step } from "@/lib/types";
import { SE_CONTACT } from "@/lib/tracks";

type NeedHelpProps = {
  step: Step;
};

export function NeedHelp({ step }: NeedHelpProps) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-navy hover:border-teal"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <HelpCircle className="h-4 w-4 text-teal" aria-hidden />
        Need Help?
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex items-end justify-center bg-navy/50 p-0 sm:items-center sm:p-6"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOpen(false);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="w-full max-w-lg rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    Current step
                  </p>
                  <h2 id={titleId} className="mt-1 text-xl font-semibold text-navy">
                    Need help with {step.title}?
                  </h2>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-muted hover:bg-paper hover:text-navy"
                  aria-label="Close help"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-4 text-base text-ink">
                Use the Help Center article for this step, or email your SE.
              </p>
              <a
                href={`mailto:${SE_CONTACT.email}`}
                className="mt-4 block rounded-xl border border-line bg-paper px-4 py-3 text-sm text-navy hover:border-teal"
              >
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark">
                  Need your SE?
                </span>
                <span className="mt-1 block font-semibold">{SE_CONTACT.name}</span>
                <span className="text-teal-dark">{SE_CONTACT.email}</span>
              </a>
              <a
                href={step.reference}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-teal-dark hover:border-teal hover:bg-paper"
              >
                {step.referenceLabel}
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
