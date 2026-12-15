"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import type { ClientState, Step, TrackId } from "@/lib/types";
import { getTrack, isRoomTrackId, STAGES } from "@/lib/tracks";
import { completedSet } from "@/lib/client-state";
import { StepCard } from "./StepCard";
import { NeedHelp } from "./NeedHelp";

type StepWizardProps = {
  track: TrackId;
  steps: Step[];
  client: ClientState;
  currentIndex: number;
  onIndexChange: (index: number) => void;
  onFinishStep: (step: Step) => void;
};

export function StepWizard({
  track,
  steps,
  client,
  currentIndex,
  onIndexChange,
  onFinishStep,
}: StepWizardProps) {
  const reduce = useReducedMotion();
  const [showVideo, setShowVideo] = useState(false);
  const [finished, setFinished] = useState(false);
  const step = steps[currentIndex];
  const done = completedSet(client, track);
  const isLast = currentIndex === steps.length - 1;
  const trackMeta = getTrack(track);

  if (!step) return null;

  function go(next: number) {
    setShowVideo(false);
    setFinished(false);
    onIndexChange(next);
  }

  function handleNext() {
    onFinishStep(step);
    if (isLast) {
      setFinished(true);
      return;
    }
    go(currentIndex + 1);
  }

  if (finished) {
    const homeHref = isRoomTrackId(track) ? "/rooms/" : "/";
    const homeLabel = isRoomTrackId(track) ? "Conference Rooms" : "dashboard";
    return (
      <section className="rounded-2xl border border-line bg-card p-5 shadow-[var(--shadow)] sm:p-8">
        <CheckCircle2 className="h-10 w-10 text-ok" aria-hidden />
        <h2 className="mt-3 text-2xl font-semibold text-navy">
          {trackMeta.shortName} walkthrough complete
        </h2>
        <p className="mt-2 max-w-xl text-muted">
          This trial path is done. Review a step, or pick another platform.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={homeHref}
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark"
          >
            Back to {homeLabel}
          </Link>
          <button
            type="button"
            onClick={() => {
              setFinished(false);
              go(0);
            }}
            className="inline-flex min-h-12 items-center rounded-lg border border-line px-5 text-sm font-semibold"
          >
            Review steps
          </button>
        </div>
      </section>
    );
  }

  const percent = Math.round(
    ((currentIndex + (done.has(step.id) ? 1 : 0)) / steps.length) * 100,
  );

  return (
    <div>
      <div className="mb-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <p className="font-semibold text-navy">{trackMeta.name}</p>
          <p className="text-muted">{percent}% through this trial</p>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-white"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          aria-label="Trial progress"
        >
          <div
            className="h-full rounded-full bg-teal transition-[width] duration-300"
            style={{ width: `${Math.max(percent, 6)}%` }}
          />
        </div>
        <ol className="mt-3 flex flex-wrap gap-2">
          {STAGES.map((stage) => {
            const active = step.stage === stage.id;
            return (
              <li
                key={stage.id}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  active ? "bg-navy text-white" : "bg-white text-muted"
                }`}
              >
                {stage.name}
              </li>
            );
          })}
        </ol>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <StepCard
            step={step}
            stepNumber={currentIndex + 1}
            totalSteps={steps.length}
            showVideo={showVideo}
            onToggleMedia={() => setShowVideo((value) => !value)}
          />
        </motion.div>
      </AnimatePresence>

      <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => go(currentIndex - 1)}
          disabled={currentIndex === 0}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back
        </button>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <NeedHelp key={step.id} step={step} />
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-dark"
          >
            {isLast ? "Finish" : "Next"}
            {isLast ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden />
            ) : (
              <ArrowRight className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
