"use client";

import Link from "next/link";
import { ArrowRight, Building2, Phone } from "lucide-react";
import type { Step } from "@/lib/types";
import { CALLING_TRACKS, ROOM_TRACKS, STAGES } from "@/lib/tracks";
import { completedSet, useClientState } from "@/lib/client-state";
import { AppShell } from "./AppShell";
import { DashboardSidebar, stageProgress } from "./Sidebar";

export function Dashboard({ steps }: { steps: Step[] }) {
  const [client] = useClientState();
  const calling = CALLING_TRACKS[0];
  const callingSteps = steps.filter((step) => step.track === calling.id);
  const callingDone = completedSet(client, calling.id);
  const roomDoneCount = ROOM_TRACKS.reduce(
    (sum, track) => sum + completedSet(client, track.id).size,
    0,
  );

  return (
    <AppShell client={client} sidebar={<DashboardSidebar client={client} steps={steps} />}>
      <main id="main" className="px-4 py-6 sm:px-6 sm:py-8">
        <p className="text-sm font-semibold text-teal-dark">Welcome back</p>
        <h1 className="mt-1 max-w-2xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          What are you installing?
        </h1>
        <p className="mt-3 max-w-xl text-base text-muted">
          Pick Conference Rooms or Webex Calling.
        </p>

        <ul className="mt-6 grid gap-4 lg:grid-cols-2">
          <li>
            <Link
              href="/rooms/"
              className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-[var(--shadow)] hover:border-teal"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-teal">
                <Building2 className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="mt-4 text-xl font-semibold text-navy">Conference Rooms</h2>
              <p className="mt-2 flex-1 text-sm text-muted">
                Finish a room trial from the network through a test meeting.
              </p>
              {roomDoneCount > 0 ? (
                <p className="mt-3 text-sm text-muted">In progress</p>
              ) : null}
              <span className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-white">
                {roomDoneCount > 0 ? "Continue" : "Start"}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </li>
          <li>
            <Link
              href={`/trial/${calling.id}/`}
              className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 shadow-[var(--shadow)] hover:border-teal"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-teal">
                <Phone className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="mt-4 text-xl font-semibold text-navy">{calling.name}</h2>
              <p className="mt-2 flex-1 text-sm text-muted">{calling.tagline}</p>
              <ul className="mt-4 space-y-2">
                {STAGES.map((stage) => {
                  const progress = stageProgress(callingSteps, callingDone, stage.id);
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
                              progress.total ? (progress.done / progress.total) * 100 : 0
                            }%`,
                          }}
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
              <span className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-teal px-4 text-sm font-semibold text-white">
                {callingDone.size > 0 ? "Continue" : "Start"}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          </li>
        </ul>
      </main>
    </AppShell>
  );
}
