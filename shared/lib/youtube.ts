// Seed data uses IDs like "EXAMPLE0011" until the real lecture list is registered.
export function isPlaceholderVideo(youtubeVideoId: string): boolean {
  return youtubeVideoId.startsWith("EXAMPLE");
}

export function embedUrl(youtubeVideoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeVideoId)}?rel=0`;
}

export function watchUrl(youtubeVideoId: string): string {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeVideoId)}`;
}

export function thumbnailUrl(youtubeVideoId: string): string | null {
  if (isPlaceholderVideo(youtubeVideoId)) return null;
  return `https://i.ytimg.com/vi/${encodeURIComponent(youtubeVideoId)}/hqdefault.jpg`;
}

/** 437 → "7:17", 3725 → "1:02:05" */
export function formatDuration(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  const ss = String(s).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
}

/** Lecture length for headers, e.g. "2시간 5분" or "48분". */
export function formatTotalDuration(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.round((totalSec % 3600) / 60);
  return h > 0 ? `${h}시간 ${m}분` : `${m}분`;
}

/** Video length in words, e.g. "20분 42초" or "1시간 2분 5초". */
export function formatDurationKo(totalSec: number): string {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return [h && `${h}시간`, m && `${m}분`, (s || totalSec === 0) && `${s}초`].filter(Boolean).join(" ");
}
