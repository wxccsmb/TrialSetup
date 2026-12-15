"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { Step, TrackId } from "@/lib/types";
import { getTrack, isRoomTrackId } from "@/lib/tracks";
import { markStepComplete, resetTrack, setCursor, useClientState } from "@/lib/client-state";
import { AppShell } from "./AppShell";
import { WizardSidebar } from "./Sidebar";
import { StepWizard } from "./StepWizard";

type TrialViewProps = {
  track: TrackId;
  steps: Step[];
};

export function TrialView({ track, steps }: TrialViewProps) {
  const [client, updateClient] = useClientState();
  const index = currentIndex(steps, client.cursor[track], client.completed[track] ?? []);
  const current = steps[index];
  const meta = getTrack(track);

  const sidebar = useMemo(
    () => (
      <WizardSidebar
        client={client}
        track={track}
        steps={steps}
        currentId={current?.id ?? steps[0]?.id}
        onSelect={(stepId) => {
          updateClient((state) => setCursor(state, track, stepId));
        }}
        onReset={() => {
          updateClient((state) => resetTrack(state, track));
        }}
      />
    ),
    [client, current?.id, steps, track, updateClient],
  );

  function finishStep(step: Step) {
    const stepIndex = steps.findIndex((item) => item.id === step.id);
    const nextStep = steps[stepIndex + 1];
    updateClient((state) =>
      markStepComplete(state, track, step.id, nextStep?.id ?? step.id),
    );
  }

  return (
    <AppShell client={client} sidebar={sidebar}>
      <main id="main" className="px-4 py-6 sm:px-6 sm:py-8">
        <p className="text-sm font-semibold text-teal-dark">
          {isRoomTrackId(track) ? (
            <>
              <Link href="/rooms/" className="hover:underline">
                Conference Rooms
              </Link>
              <span aria-hidden> / </span>
              {meta.shortName}
            </>
          ) : (
            meta.deviceHint
          )}
        </p>
        <h1 className="sr-only">{meta.name} trial</h1>
        <StepWizard
          track={track}
          steps={steps}
          client={client}
          currentIndex={index}
          onIndexChange={(nextIndex) => {
            const step = steps[nextIndex];
            if (step) updateClient((state) => setCursor(state, track, step.id));
          }}
          onFinishStep={finishStep}
        />
      </main>
    </AppShell>
  );
}

function currentIndex(steps: Step[], cursor: string | null, completed: string[]): number {
  if (cursor) {
    const found = steps.findIndex((step) => step.id === cursor);
    if (found >= 0) return found;
  }
  const firstOpen = steps.findIndex((step) => !completed.includes(step.id));
  return firstOpen === -1 ? Math.max(steps.length - 1, 0) : firstOpen;
}
