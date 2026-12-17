"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

/**
 * Muted, looping demo clip that plays while on screen.
 * With Reduce Motion on, it stays paused on its poster (and shows controls if `controls`).
 */
export default function AutoVideo({
  src,
  poster,
  label,
  controls = false,
  className,
}: {
  src: string;
  poster?: string;
  label: string;
  controls?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const still = reduce === true;

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce !== false) return;
    v.muted = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      controls={controls || undefined}
      aria-label={label}
      data-still={still || undefined}
    />
  );
}
