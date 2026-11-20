import { PlayCircle } from "lucide-react";
import { embedUrl, isPlaceholderVideo } from "@/shared/lib/youtube";

/** In-site playback via YouTube Embed (FR-VW-03, FR-VW-04). */
export function YouTubePlayer({ youtubeVideoId, title }: { youtubeVideoId: string; title: string }) {
  if (isPlaceholderVideo(youtubeVideoId)) {
    return (
      <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-[16px] bg-placeholder px-6 text-center">
        <PlayCircle className="h-12 w-12 text-brand" strokeWidth={1.25} />
        <p className="text-sm font-semibold">예시 영상입니다</p>
        <p className="text-xs text-muted">실제 강의를 등록하면 이 자리에서 YouTube 영상이 재생됩니다.</p>
      </div>
    );
  }

  return (
    <div className="aspect-video w-full overflow-hidden rounded-[16px] bg-black">
      <iframe
        key={youtubeVideoId}
        src={embedUrl(youtubeVideoId)}
        title={title}
        className="h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
