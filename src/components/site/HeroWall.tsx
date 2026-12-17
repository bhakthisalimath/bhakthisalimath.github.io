"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Entry } from "@/data/catalog";
import { Thumb, eventLine } from "./Thumb";

/** Tilted wall of metal-framed project tiles. Gold = hackathon. Leans gently toward the cursor. */
export default function HeroWall({ items, featured }: { items: Entry[]; featured: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const wall = ref.current;
    if (!wall) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (min-width: 901px)").matches) return;
    let raf = 0;
    const onMove = (ev: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = ev.clientX / window.innerWidth - 0.5;
        const y = ev.clientY / window.innerHeight - 0.5;
        wall.style.setProperty("--ly", `${(x * 8).toFixed(2)}deg`);
        wall.style.setProperty("--lx", `${(-y * 6).toFixed(2)}deg`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ul className="wall" ref={ref} aria-label="Featured projects">
      {items.map((e) => {
        const detail = e.hackathon ? eventLine(e) || "Hackathon" : e.tech.slice(0, 2).join(" · ");
        return (
          <li key={e.id}>
            <Link href={e.href} className={`mt${e.hackathon ? " hk" : ""}${e.repo === featured ? " on" : ""}`} aria-label={`${e.repo}: ${e.oneLine}`}>
              <span className="bez">
                <Thumb e={e} />
                <span className="cap">
                  <b>{e.repo}</b>
                  <i>{detail}{e.video ? " · demo" : ""}</i>
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
