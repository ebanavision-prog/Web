import { cache } from "react";
import { db } from "./db";

/**
 * Admins paste whatever they copy from the browser (full watch/youtu.be/shorts
 * link, or sometimes just the bare ID). YouTubeEmbed builds the iframe src as
 * `youtube.com/embed/${id}` directly, so a full URL here produces a broken
 * nested URL that YouTube can't resolve — the player box renders but the
 * video never loads. Normalize to the bare 11-char ID before storing.
 */
export function extractYoutubeId(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;

  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/
  );
  if (match) return match[1];

  return trimmed;
}

export const getVocesGuests = cache(async () => {
  return db.vocesGuest.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } });
});

export const getVocesSettings = cache(async () => {
  return db.vocesSettings.findUnique({ where: { id: 1 } });
});
