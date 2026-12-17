"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export type DemoSource = { label: string; kind: "video" | "youtube"; src: string; poster?: string };

/** Project demo near the top of the page. Starts playing muted on arrival (not with Reduce Motion on). */
export default function DemoPlayer({ sources, title }: { sources: DemoSource[]; title: string }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const s = sources[i];

  useEffect(() => {
    const v = ref.current;
    if (!v || reduce !== false) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [i, reduce]);

  const auto = reduce === false;
  return (
    <div className="demo">
      {s.kind === "video" ? (
        <video key={s.src} ref={ref} src={s.src} poster={s.poster} muted loop playsInline controls preload="auto" aria-label={`${title}: ${s.label}`} />
      ) : reduce === null ? null : (
        <iframe
          key={s.src}
          src={`https://www.youtube-nocookie.com/embed/${s.src}?autoplay=${auto ? 1 : 0}&mute=1&playsinline=1&rel=0&modestbranding=1&cc_load_policy=1`}
          title={`${title}: ${s.label}`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      )}
      {sources.length > 1 && (
        <div className="tabs" role="tablist" aria-label="Videos">
          {sources.map((x, n) => (
            <button key={x.src} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)}>{x.label}</button>
          ))}
        </div>
      )}
      {auto && <p className="note">● Playing muted{s.kind === "youtube" ? " · unmute in the player" : ""}</p>}
    </div>
  );
}
