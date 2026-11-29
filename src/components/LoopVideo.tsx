"use client";

import { useEffect, useRef } from "react";

/** Autoplays muted on loop, unless the visitor prefers reduced motion. */
export function LoopVideo({ src, poster, alt }: { src: string; poster: string; alt: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {
      /* Autoplay blocked; the controls are still there. */
    });
  }, []);

  return <video ref={ref} src={src} poster={poster} muted loop playsInline controls aria-label={alt} />;
}
