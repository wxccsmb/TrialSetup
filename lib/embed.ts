export type EmbedKind = "youtube" | "loom";

export type EmbedTarget = {
  kind: EmbedKind;
  src: string;
  title: string;
};

const YOUTUBE_RE =
  /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/;
const LOOM_RE = /loom\.com\/(?:share|embed)\/([a-zA-Z0-9]+)/;

export function toEmbed(url: string, title: string): EmbedTarget | null {
  const youtube = url.match(YOUTUBE_RE);
  if (youtube) {
    return {
      kind: "youtube",
      src: `https://www.youtube-nocookie.com/embed/${youtube[1]}`,
      title,
    };
  }

  const loom = url.match(LOOM_RE);
  if (loom) {
    return {
      kind: "loom",
      src: `https://www.loom.com/embed/${loom[1]}`,
      title,
    };
  }

  return null;
}
