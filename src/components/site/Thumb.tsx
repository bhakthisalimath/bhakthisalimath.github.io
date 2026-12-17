import type { Entry } from "@/data/catalog";

/** A project's poster image, or a terminal-style label when it has no image yet. */
export function Thumb({ e, alt = "" }: { e: Entry; alt?: string }) {
  if (e.poster) {
    const contain = e.poster.position === "contain";
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={e.poster.src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={contain ? "contain" : undefined}
        style={!contain && e.poster.position ? { objectPosition: e.poster.position } : undefined}
      />
    );
  }
  return <span className="term">$ {e.tag}</span>;
}

export function eventLine(e: Entry) {
  return [e.event, e.award].filter(Boolean).join(" · ");
}

export function ytLoopSrc(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0&modestbranding=1`;
}
