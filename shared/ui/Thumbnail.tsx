"use client";

import { useState } from "react";
import { PlayCircle } from "lucide-react";

interface ThumbnailProps {
  src: string | null;
  alt: string;
  className?: string;
}

/** 16:9 image; shows a neutral panel when there is no image or it fails to load. */
export function Thumbnail({ src, alt, className = "" }: ThumbnailProps) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <div className={`relative aspect-video w-full overflow-hidden rounded-[16px] bg-placeholder ${className}`}>
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps Vercel image optimization quota unused
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-brand" role="img" aria-label={alt}>
          <PlayCircle className="h-1/3 w-1/3" strokeWidth={1.25} />
        </div>
      )}
    </div>
  );
}
