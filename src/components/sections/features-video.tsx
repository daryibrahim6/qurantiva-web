"use client";

import { useEffect, useRef } from "react";

export function FeaturesVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(v);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-hidden rounded-2xl bg-accent-950 ring-1 ring-inset ring-surface/10 shadow-lg">
      <video
        ref={videoRef}
        muted
        controls
        playsInline
        loop
        preload="metadata"
        className="h-full w-full object-contain"
      >
        <source src="/assets/videos/slogan.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
