import type { RoomTrackId, StageId, StageMeta, TrackId, TrackMeta } from "./types";
import { ROOM_TRACK_IDS, TRACK_IDS } from "./types";

export const TRACKS: TrackMeta[] = [
  {
    id: "room-os",
    name: "Cisco Room OS",
    shortName: "Room OS",
    tagline: "Register a Room Kit to Control Hub, then turn on calling.",
    deviceHint: "Room Kit, Board, Desk, Room Bar",
    family: "rooms",
  },
  {
    id: "zoom",
    name: "Zoom Room",
    shortName: "Zoom",
    tagline: "Create the Zoom Room, pair the appliance, then test Zoom Phone.",
    deviceHint: "Zoom Rooms appliance or Cisco device in Zoom mode",
    family: "rooms",
  },
  {
    id: "mtr",
    name: "Microsoft Teams Rooms",
    shortName: "MTR",
    tagline: "Prepare the room PC, assign a license, and sign in.",
    deviceHint: "Teams Rooms on Windows or Cisco Room OS MTR",
    family: "rooms",
  },
  {
    id: "google",
    name: "Google",
    shortName: "Google",
    tagline: "Enroll Meet hardware, bind the calendar, then place a test meeting.",
    deviceHint: "Meet Series One, Chromebox, or Cisco in Google Meet mode",
    family: "rooms",
  },
  {
    id: "webex-calling",
    name: "Webex Calling",
    shortName: "Calling",
    tagline: "Stand up a location, numbers, and a workspace phone.",
    deviceHint: "MPP phones, Room devices, Webex App",
    family: "calling",
  },
];

export const ROOM_TRACKS = TRACKS.filter((track) => track.family === "rooms");
export const CALLING_TRACKS = TRACKS.filter((track) => track.family === "calling");

export const STAGES: StageMeta[] = [
  {
    id: "network-prep",
    name: "Network Prep",
    summary: "Ports, DNS, NTP, and media path",
  },
  {
    id: "endpoint-registration",
    name: "Endpoint Registration",
    summary: "Workspace, activation, sign-in",
  },
  {
    id: "calling-setup",
    name: "Calling Setup",
    summary: "License, number, test call",
  },
];

export const SE_CONTACT = {
  name: "Alejandra Gonzalez Romero",
  email: "alejgonz@cisco.com",
} as const;

export const MOCK_CLIENT = {
  customer: "Acme Manufacturing",
  site: "Austin HQ — Boardroom A",
  device: "Cisco Room Kit Pro",
  trialId: "TRIAL-8842",
  contact: `${SE_CONTACT.name}, ${SE_CONTACT.email}`,
} as const;

export function isTrackId(value: string): value is TrackId {
  return (TRACK_IDS as readonly string[]).includes(value);
}

export function isRoomTrackId(value: TrackId): value is RoomTrackId {
  return (ROOM_TRACK_IDS as readonly string[]).includes(value);
}

export function getTrack(id: TrackId): TrackMeta {
  const track = TRACKS.find((item) => item.id === id);
  if (!track) throw new Error(`Unknown track: ${id}`);
  return track;
}

export function getStage(id: StageId): StageMeta {
  const stage = STAGES.find((item) => item.id === id);
  if (!stage) throw new Error(`Unknown stage: ${id}`);
  return stage;
}

export function stageIndex(id: StageId): number {
  return STAGES.findIndex((stage) => stage.id === id);
}
