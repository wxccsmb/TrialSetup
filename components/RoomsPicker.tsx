"use client";

import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MonitorSmartphone,
  Users,
  Video,
} from "lucide-react";
import type { Step, TrackId } from "@/lib/types";
import { ROOM_TRACKS, STAGES } from "@/lib/tracks";
import { completedSet, useClientState } from "@/lib/client-state";
import { AppShell } from "./AppShell";
import { RoomsSidebar, stageProgress } from "./Sidebar";

const ICONS: Record<TrackId, typeof MonitorSmartphone> = {
  "room-os": MonitorSmartphone,
  zoom: Video,
  mtr: Users,
  google: CalendarDays,
  "webex-calling": Video,
};

export function RoomsPicker({ steps }: { steps: Step[] }) {
  const [client] = useClientState();

  return (
    <AppShell client={client} sidebar={<RoomsSidebar client={client} steps={steps} />}>
      <main id="main" className="px-4 py-6 sm:px-6 sm:py-8">
        <p className="text-sm font-semibold text-teal-dark">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span aria-hidden> / </span>
          Conference Rooms
        </p>
        <h1 className="mt-1 max-w-2xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Choose the room platform
        </h1>
        <p className="mt-3 max-w-xl text-base text-muted">
          Same three stages on each platform: Network Prep, Endpoint Registration,
          Calling Setup.
        </p>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {ROOM_TRACKS.map((track) => {
            const Icon = ICONS[track.id];
            const trackSteps = steps.filter((step) => step.track === track.id);
            const done = completedSet(client, track.id);
            const started = done.size > 0;
            return (
              <li key={track.id}>
                <Link
                  href={`/trial/${track.id}/`}
                  className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-[var(--shadow)] hover:border-teal"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-teal">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h2 className="mt-4 text-xl font-semibold text-navy">{track.name}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted">{track.tagline}</p>
                  <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-muted">
                    {track.deviceHint}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {STAGES.map((stage) => {
                      const progress = stageProgress(trackSteps, done, stage.id);
                      return (
                        <li key={stage.id}>
                          <span className="flex items-center justify-between text-sm">
                            <span className="font-medium text-ink">{stage.name}</span>
                            <span className="text-muted">
                              {progress.done}/{progress.total}
                            </span>
                          </span>
                          <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-paper">
                            <span
                              className="block h-full rounded-full bg-teal"
                              style={{
                                width: `${
                                  progress.total
                                    ? (progress.done / progress.total) * 100
                                    : 0
                                }%`,
                              }}
                            />
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <span className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-white">
                    {started ? "Continue" : "Start"}
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </main>
    </AppShell>
  );
}
