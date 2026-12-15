"use client";

import Link from "next/link";
import { Check, Circle } from "lucide-react";
import type { ClientState, StageId, Step, TrackId } from "@/lib/types";
import { CALLING_TRACKS, ROOM_TRACKS, STAGES, getTrack, isRoomTrackId } from "@/lib/tracks";
import { completedSet } from "@/lib/client-state";

type SidebarBaseProps = {
  client: ClientState;
  steps: Step[];
};

export function DashboardSidebar({ client, steps }: SidebarBaseProps) {
  const calling = CALLING_TRACKS[0];
  const callingSteps = steps.filter((step) => step.track === calling.id);
  const roomDone = ROOM_TRACKS.reduce(
    (sum, track) => sum + completedSet(client, track.id).size,
    0,
  );
  const roomTotal = steps.filter((step) => isRoomTrackId(step.track)).length;
  const callingDone = completedSet(client, calling.id).size;

  return (
    <div className="space-y-6">
      <ClientCard client={client} />
      <nav aria-label="Trial areas">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Trials
        </p>
        <ul className="mt-3 space-y-2">
          <li>
            <Link
              href="/rooms/"
              className="block rounded-xl border border-line bg-white p-3 hover:border-teal"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="font-semibold text-navy">Conference Rooms</span>
                <span className="text-xs text-muted">
                  {roomDone}/{roomTotal}
                </span>
              </span>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-paper">
                <span
                  className="block h-full rounded-full bg-teal"
                  style={{
                    width: `${roomTotal ? (roomDone / roomTotal) * 100 : 0}%`,
                  }}
                />
              </span>
            </Link>
          </li>
          <li>
            <Link
              href={`/trial/${calling.id}/`}
              className="block rounded-xl border border-line bg-white p-3 hover:border-teal"
            >
              <span className="flex items-center justify-between gap-2">
                <span className="font-semibold text-navy">{calling.shortName}</span>
                <span className="text-xs text-muted">
                  {callingDone}/{callingSteps.length}
                </span>
              </span>
              <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-paper">
                <span
                  className="block h-full rounded-full bg-teal"
                  style={{
                    width: `${
                      callingSteps.length ? (callingDone / callingSteps.length) * 100 : 0
                    }%`,
                  }}
                />
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export function RoomsSidebar({ client, steps }: SidebarBaseProps) {
  return (
    <div className="space-y-6">
      <ClientCard client={client} />
      <nav aria-label="Room platforms">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Conference rooms
        </p>
        <ul className="mt-3 space-y-2">
          {ROOM_TRACKS.map((track) => {
            const trackSteps = steps.filter((step) => step.track === track.id);
            const done = completedSet(client, track.id).size;
            return (
              <li key={track.id}>
                <Link
                  href={`/trial/${track.id}/`}
                  className="block rounded-xl border border-line bg-white p-3 hover:border-teal"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-navy">{track.shortName}</span>
                    <span className="text-xs text-muted">
                      {done}/{trackSteps.length}
                    </span>
                  </span>
                  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-paper">
                    <span
                      className="block h-full rounded-full bg-teal"
                      style={{
                        width: `${trackSteps.length ? (done / trackSteps.length) * 100 : 0}%`,
                      }}
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <Link
        href="/"
        className="text-sm font-semibold text-muted underline-offset-2 hover:text-navy hover:underline"
      >
        Back to home
      </Link>
    </div>
  );
}

type WizardSidebarProps = {
  client: ClientState;
  track: TrackId;
  steps: Step[];
  currentId: string;
  onSelect: (stepId: string) => void;
  onReset: () => void;
};

export function WizardSidebar({
  client,
  track,
  steps,
  currentId,
  onSelect,
  onReset,
}: WizardSidebarProps) {
  const done = completedSet(client, track);
  const currentIndex = steps.findIndex((step) => step.id === currentId);
  const meta = getTrack(track);
  const backHref = isRoomTrackId(track) ? "/rooms/" : "/";
  const backLabel = isRoomTrackId(track) ? "Conference Rooms" : "Home";

  return (
    <div className="space-y-6">
      <ClientCard client={client} />
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {meta.shortName} progress
        </p>
        <p className="mt-1 text-sm text-muted">
          {done.size} of {steps.length} steps
        </p>
      </div>
      <nav aria-label="Trial steps">
        {STAGES.map((stage) => {
          const stageSteps = steps.filter((step) => step.stage === stage.id);
          if (stageSteps.length === 0) return null;
          const stageDone = stageSteps.filter((step) => done.has(step.id)).length;
          return (
            <div key={stage.id} className="mb-4">
              <p className="flex items-center justify-between text-sm font-semibold text-navy">
                {stage.name}
                <span className="text-xs font-medium text-muted">
                  {stageDone}/{stageSteps.length}
                </span>
              </p>
              <ol className="mt-2 space-y-1">
                {stageSteps.map((step) => {
                  const index = steps.findIndex((item) => item.id === step.id);
                  const complete = done.has(step.id);
                  const current = step.id === currentId;
                  const reachable = index <= currentIndex || complete;
                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => reachable && onSelect(step.id)}
                        disabled={!reachable}
                        aria-current={current ? "step" : undefined}
                        className={`flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left text-sm ${
                          current
                            ? "bg-navy text-white"
                            : reachable
                              ? "text-ink hover:bg-paper"
                              : "cursor-not-allowed text-muted/70"
                        }`}
                      >
                        {complete ? (
                          <Check
                            className={`h-4 w-4 shrink-0 ${current ? "text-white" : "text-ok"}`}
                            aria-hidden
                          />
                        ) : (
                          <Circle className="h-4 w-4 shrink-0" aria-hidden />
                        )}
                        <span className="truncate">{step.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </nav>
      <button
        type="button"
        onClick={onReset}
        className="text-sm font-semibold text-muted underline-offset-2 hover:text-navy hover:underline"
      >
        Reset this trial
      </button>
      <Link
        href={backHref}
        className="block text-sm font-semibold text-muted underline-offset-2 hover:text-navy hover:underline"
      >
        Back to {backLabel}
      </Link>
    </div>
  );
}

function ClientCard({ client }: { client: ClientState }) {
  return (
    <section
      aria-label="Trial customer"
      className="rounded-xl border border-line bg-white p-3"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        Customer
      </p>
      <p className="mt-1 font-semibold text-navy">{client.customer}</p>
      <p className="mt-1 text-sm text-muted">{client.site}</p>
      <p className="text-sm text-muted">{client.device}</p>
      <p className="mt-2 font-mono text-xs text-muted">{client.trialId}</p>
    </section>
  );
}

export function stageProgress(
  steps: Step[],
  completed: Set<string>,
  stage: StageId,
): { done: number; total: number } {
  const items = steps.filter((step) => step.stage === stage);
  return {
    done: items.filter((step) => completed.has(step.id)).length,
    total: items.length,
  };
}
