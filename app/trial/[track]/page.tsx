import { notFound } from "next/navigation";
import { TrialView } from "@/components/TrialView";
import { loadStepsForTrack } from "@/lib/load-guides";
import { TRACKS, isTrackId } from "@/lib/tracks";

export function generateStaticParams() {
  return TRACKS.map((track) => ({ track: track.id }));
}

export default function TrialPage({
  params,
}: {
  params: { track: string };
}) {
  const { track } = params;
  if (!isTrackId(track)) notFound();
  const steps = loadStepsForTrack(track);
  if (steps.length === 0) notFound();

  return <TrialView track={track} steps={steps} />;
}
