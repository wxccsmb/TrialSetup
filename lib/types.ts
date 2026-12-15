export const TRACK_IDS = [
  "room-os",
  "zoom",
  "mtr",
  "google",
  "webex-calling",
] as const;
export type TrackId = (typeof TRACK_IDS)[number];

export const ROOM_TRACK_IDS = ["room-os", "zoom", "mtr", "google"] as const;
export type RoomTrackId = (typeof ROOM_TRACK_IDS)[number];

export const STAGE_IDS = [
  "network-prep",
  "endpoint-registration",
  "calling-setup",
] as const;
export type StageId = (typeof STAGE_IDS)[number];

export type Step = {
  id: string;
  track: TrackId;
  stage: StageId;
  title: string;
  order: number;
  image?: string;
  video?: string;
  reference: string;
  referenceLabel: string;
  body: string;
};

export type TrackMeta = {
  id: TrackId;
  name: string;
  shortName: string;
  tagline: string;
  deviceHint: string;
  family: "rooms" | "calling";
};

export type StageMeta = {
  id: StageId;
  name: string;
  summary: string;
};

export type MockClient = {
  customer: string;
  site: string;
  device: string;
  trialId: string;
  contact: string;
};

export type ClientState = MockClient & {
  selectedTrack: TrackId | null;
  completed: Record<TrackId, string[]>;
  cursor: Record<TrackId, string | null>;
};
