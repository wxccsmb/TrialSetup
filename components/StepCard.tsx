"use client";

import { ExternalLink, ImageIcon, Video } from "lucide-react";
import type { Step } from "@/lib/types";
import { toEmbed } from "@/lib/embed";
import { MediaEmbed } from "./MediaEmbed";
import { StepMarkdown } from "./StepMarkdown";

type StepCardProps = {
  step: Step;
  stepNumber: number;
  totalSteps: number;
  showVideo: boolean;
  onToggleMedia: () => void;
};

export function StepCard({
  step,
  stepNumber,
  totalSteps,
  showVideo,
  onToggleMedia,
}: StepCardProps) {
  const hasEmbed = Boolean(step.video && toEmbed(step.video, step.title));
  const hasImage = Boolean(step.image);

  return (
    <article
      className="rounded-2xl border border-line bg-card p-4 shadow-[var(--shadow)] sm:p-6"
      aria-labelledby={`step-title-${step.id}`}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
        Step {stepNumber} of {totalSteps}
      </p>
      <h2
        id={`step-title-${step.id}`}
        className="mt-1 text-2xl font-semibold tracking-tight text-navy sm:text-[1.7rem]"
      >
        {step.title}
      </h2>

      {(hasEmbed || hasImage) && (
        <div className="mt-4">
          {hasEmbed && hasImage && (
            <div
              className="mb-3 inline-flex rounded-lg border border-line bg-paper p-1"
              role="tablist"
              aria-label="Step media"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!showVideo}
                className={`inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold ${
                  !showVideo
                    ? "bg-white text-navy shadow-sm"
                    : "text-muted hover:text-navy"
                }`}
                onClick={() => showVideo && onToggleMedia()}
              >
                <ImageIcon className="h-4 w-4" aria-hidden />
                Diagram
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showVideo}
                className={`inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-semibold ${
                  showVideo
                    ? "bg-white text-navy shadow-sm"
                    : "text-muted hover:text-navy"
                }`}
                onClick={() => !showVideo && onToggleMedia()}
              >
                <Video className="h-4 w-4" aria-hidden />
                Video
              </button>
            </div>
          )}
          <MediaEmbed
            image={step.image}
            video={step.video}
            title={step.title}
            showVideo={hasEmbed && (showVideo || !hasImage)}
          />
        </div>
      )}

      <div className="mt-5">
        <StepMarkdown source={step.body} />
      </div>

      <a
        href={step.reference}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-teal-dark hover:border-teal hover:bg-paper"
      >
        {step.referenceLabel}
        <ExternalLink className="h-4 w-4" aria-hidden />
      </a>
    </article>
  );
}
