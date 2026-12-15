"use client";

import { useCallback, useSyncExternalStore } from "react";
import type { ClientState, TrackId } from "./types";
import { MOCK_CLIENT, TRACKS } from "./tracks";
import { TRACK_IDS } from "./types";

export const STORAGE_KEY = "trial-concierge:v2";
const CHANGE_EVENT = "trial-concierge";

export function emptyCompleted(): Record<TrackId, string[]> {
  return Object.fromEntries(TRACK_IDS.map((id) => [id, [] as string[]])) as Record<
    TrackId,
    string[]
  >;
}

export function emptyCursor(): Record<TrackId, string | null> {
  return Object.fromEntries(TRACK_IDS.map((id) => [id, null])) as Record<
    TrackId,
    string | null
  >;
}

export function defaultClientState(): ClientState {
  return {
    ...MOCK_CLIENT,
    selectedTrack: null,
    completed: emptyCompleted(),
    cursor: emptyCursor(),
  };
}

const SERVER_SNAPSHOT = defaultClientState();
let cachedRaw: string | null | undefined;
let cachedState: ClientState = SERVER_SNAPSHOT;

function parseState(raw: string | null): ClientState {
  if (!raw) return defaultClientState();
  try {
    const parsed = JSON.parse(raw) as Partial<ClientState>;
    return {
      ...defaultClientState(),
      ...parsed,
      ...MOCK_CLIENT,
      completed: {
        ...emptyCompleted(),
        ...(parsed.completed ?? {}),
      },
      cursor: {
        ...emptyCursor(),
        ...(parsed.cursor ?? {}),
      },
    };
  } catch {
    return defaultClientState();
  }
}

export function loadClientState(): ClientState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cachedRaw) return cachedState;
  cachedRaw = raw;
  cachedState = parseState(raw);
  return cachedState;
}

function getServerSnapshot(): ClientState {
  return SERVER_SNAPSHOT;
}

function notify(): void {
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function saveClientState(state: ClientState): void {
  if (typeof window === "undefined") return;
  const raw = JSON.stringify(state);
  window.localStorage.setItem(STORAGE_KEY, raw);
  cachedRaw = raw;
  cachedState = state;
  notify();
}

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function useClientState(): [
  ClientState,
  (updater: (current: ClientState) => ClientState) => void,
] {
  const state = useSyncExternalStore(subscribe, loadClientState, getServerSnapshot);

  const update = useCallback((updater: (current: ClientState) => ClientState) => {
    saveClientState(updater(loadClientState()));
  }, []);

  return [state, update];
}

export function markStepComplete(
  state: ClientState,
  track: TrackId,
  stepId: string,
  nextStepId?: string | null,
): ClientState {
  const current = state.completed[track] ?? [];
  const completed = current.includes(stepId) ? current : [...current, stepId];
  return {
    ...state,
    selectedTrack: track,
    completed: {
      ...state.completed,
      [track]: completed,
    },
    cursor: {
      ...state.cursor,
      [track]: nextStepId ?? stepId,
    },
  };
}

export function setCursor(
  state: ClientState,
  track: TrackId,
  stepId: string,
): ClientState {
  return {
    ...state,
    selectedTrack: track,
    cursor: {
      ...state.cursor,
      [track]: stepId,
    },
  };
}

export function resetTrack(state: ClientState, track: TrackId): ClientState {
  return {
    ...state,
    completed: {
      ...state.completed,
      [track]: [],
    },
    cursor: {
      ...state.cursor,
      [track]: null,
    },
  };
}

export function completedSet(state: ClientState, track: TrackId): Set<string> {
  return new Set(state.completed[track] ?? []);
}

export function trackLabel(track: TrackId): string {
  return TRACKS.find((item) => item.id === track)?.shortName ?? track;
}
