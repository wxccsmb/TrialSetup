"use client";

import { toEmbed } from "@/lib/embed";

type MediaEmbedProps = {
  image?: string;
  video?: string;
  title: string;
  showVideo: boolean;
};

export function MediaEmbed({ image, video, title, showVideo }: MediaEmbedProps) {
  const embed = video ? toEmbed(video, title) : null;
  const useVideo = Boolean(showVideo && embed);

  if (useVideo && embed) {
    return (
      <div className="overflow-hidden rounded-xl border border-line bg-navy">
        <div className="relative aspect-video">
          <iframe
            src={embed.src}
            title={`${embed.kind === "loom" ? "Loom" : "YouTube"}: ${embed.title}`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    );
  }

  if (image) {
    return (
      <figure className="overflow-hidden rounded-xl border border-line bg-paper">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" className="h-auto w-full" />
        <figcaption className="sr-only">{title}</figcaption>
      </figure>
    );
  }

  return (
    <div
      className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-line bg-paper text-sm text-muted"
      role="img"
      aria-label={`No media for ${title}`}
    >
      Media slot
    </div>
  );
}
