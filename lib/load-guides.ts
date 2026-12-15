import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { StageId, Step, TrackId } from "./types";
import { STAGE_IDS, TRACK_IDS } from "./types";
import { stageIndex } from "./tracks";

const GUIDES_DIR = path.join(process.cwd(), "guides");

function asTrack(value: unknown): TrackId {
  if (typeof value === "string" && TRACK_IDS.includes(value as TrackId)) {
    return value as TrackId;
  }
  throw new Error(`Invalid track in frontmatter: ${String(value)}`);
}

function asStage(value: unknown): StageId {
  if (typeof value === "string" && STAGE_IDS.includes(value as StageId)) {
    return value as StageId;
  }
  throw new Error(`Invalid stage in frontmatter: ${String(value)}`);
}

function asString(value: unknown, field: string): string {
  if (typeof value === "string" && value.trim()) return value.trim();
  throw new Error(`Missing ${field} in frontmatter`);
}

function asOptionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function parseGuideFile(filePath: string): Step {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const id = asString(data.id, "id");

  return {
    id,
    track: asTrack(data.track),
    stage: asStage(data.stage),
    title: asString(data.title, "title"),
    order: typeof data.order === "number" ? data.order : 0,
    image: asOptionalString(data.image),
    video: asOptionalString(data.video),
    reference: asString(data.reference, "reference"),
    referenceLabel: asOptionalString(data.referenceLabel) || "Open reference",
    body: content.trim(),
  };
}

export function loadAllSteps(): Step[] {
  const steps: Step[] = [];

  for (const track of TRACK_IDS) {
    const dir = path.join(GUIDES_DIR, track);
    if (!fs.existsSync(dir)) continue;
    const files = fs
      .readdirSync(dir)
      .filter((name) => name.endsWith(".mdx"))
      .sort();

    for (const file of files) {
      steps.push(parseGuideFile(path.join(dir, file)));
    }
  }

  return steps.sort((a, b) => {
    if (a.track !== b.track) return a.track.localeCompare(b.track);
    const stageDiff = stageIndex(a.stage) - stageIndex(b.stage);
    if (stageDiff !== 0) return stageDiff;
    return a.order - b.order;
  });
}

export function loadStepsForTrack(track: TrackId): Step[] {
  return loadAllSteps().filter((step) => step.track === track);
}
