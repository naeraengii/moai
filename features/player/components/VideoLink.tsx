import type { MouseEvent, ReactNode } from "react";
import type { Video } from "@/shared/domain/types";

/** Link to another video: a plain ?v= link without JS, an in-place switch with it. */
export function VideoLink({
  video,
  onSelect,
  className,
  children,
  ...rest
}: {
  video: Video;
  onSelect?: (video: Video) => void;
  className?: string;
  children: ReactNode;
  "aria-current"?: "true";
  "aria-label"?: string;
}) {
  function handleClick(e: MouseEvent) {
    if (!onSelect) return;
    e.preventDefault();
    onSelect(video);
  }
  return (
    <a href={`?v=${encodeURIComponent(video.youtubeVideoId)}`} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
}
