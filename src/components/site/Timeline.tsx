"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Entry } from "@/data/catalog";
import { Thumb, eventLine, ytLoopSrc } from "./Thumb";
import AutoVideo from "./AutoVideo";

type Year = { year: number; items: Entry[] };

function TileMedia({ e }: { e: Entry }) {
  return (
    <span className="media">
      <Thumb e={e} />
      {e.video ? (
        <AutoVideo src={e.video} poster={e.poster?.src} label={`${e.name} demo`} />
      ) : e.youtube ? (
        <iframe src={ytLoopSrc(e.youtube)} title={`${e.name} demo`} loading="lazy" tabIndex={-1} aria-hidden="true" allow="autoplay; encrypted-media" />
      ) : null}
      {(e.video || e.youtube) && <span className="live" aria-hidden="true">● DEMO</span>}
    </span>
  );
}

function Tile({ e, whole }: { e: Entry; whole: boolean }) {
  const ev = eventLine(e);
  if (whole) {
    return (
      <Link href={e.href} className={`tile whole${e.hackathon ? " hk" : ""}`}>
        <TileMedia e={e} />
        <span className="tcap">
          {ev && <span className="chip ev">{ev}</span>}
          <b>{e.name}</b>
          <span className="one">{e.oneLine}</span>
          <span className="go">Open project →</span>
        </span>
      </Link>
    );
  }
  if (e.hackathon) {
    return (
      <Link href={e.href} className="tile hk full">
        <TileMedia e={e} />
        <span className="tcap"><b>{e.name}</b><small>{ev || "Hackathon"}</small></span>
      </Link>
    );
  }
  if (e.poster) {
    return (
      <Link href={e.href} className="tile side">
        <TileMedia e={e} />
        <span className="tcap"><b>{e.name}</b><small>{e.tech.slice(0, 2).join(" · ")}</small></span>
      </Link>
    );
  }
  return (
    <Link href={e.href} className="tile txt">
      <span className="ico" aria-hidden="true">$ {e.tag}</span>
      <span><b>{e.name}</b><small>{e.tech.slice(0, 2).join(" · ")}</small></span>
    </Link>
  );
}

/**
 * Horizontal year timeline, newest first. Every year block is the same size:
 * tiles stretch to fill it, so a quiet year doesn't look like less work.
 */
export default function Timeline({
  years,
  upcoming,
  upcomingYear,
  currentYear,
  total,
}: {
  years: Year[];
  upcoming: { title: string; note: string; event?: string; when?: string }[];
  upcomingYear: number;
  currentYear: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const yr = el.querySelector<HTMLElement>(".yr");
    const w = yr ? yr.offsetWidth + 24 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * w, behavior: reduce ? "auto" : "smooth" });
  };

  const onKey = (ev: React.KeyboardEvent) => {
    if (ev.target !== ref.current) return;
    if (ev.key === "ArrowRight") { ev.preventDefault(); step(1); }
    if (ev.key === "ArrowLeft") { ev.preventDefault(); step(-1); }
  };

  return (
    <section id="index" aria-labelledby="ix-h" className="wrap">
      <div className="shead">
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <h2 id="ix-h">Every build, by year</h2>
          <p className="sub">{total} projects · newest first · scroll right for earlier years</p>
        </div>
        <div className="tl-ctl">
          <Link href="/projects/" style={{ fontSize: 14, marginRight: 12 }}>Search all projects →</Link>
          <button type="button" className="navb" aria-label="Newer years" disabled={atStart} onClick={() => step(-1)}>←</button>
          <button type="button" className="navb" aria-label="Earlier years" disabled={atEnd} onClick={() => step(1)}>→</button>
        </div>
      </div>
      <div className="tl-wrap">
        <div className="tl" ref={ref} role="region" aria-label={`Timeline of builds, ${upcomingYear} to ${years[years.length - 1]?.year}`} tabIndex={0} onKeyDown={onKey}>
          {upcoming.length > 0 && (
            <div className="yr up">
              <div className="ax fut"><i /></div>
              <div className="yh"><h3 className="fut">{upcomingYear}</h3><span className="pill dash">UPCOMING</span><span>{upcoming.length} in progress</span></div>
              <div className="ygrid" style={{ gridTemplateRows: `repeat(${upcoming.length}, minmax(0, 1fr))` }}>
                {upcoming.map((u, i) => (
                  <div key={i} className="soon">
                    {u.event && <span className="ev">{u.event}{u.when ? ` · ${u.when}` : ""}</span>}
                    <b>{u.title}</b>
                    <small>{u.note}</small>
                  </div>
                ))}
              </div>
            </div>
          )}
          {years.map(({ year, items }) => {
            const whole = items.length === 1;
            const cells = items.reduce((n, e) => n + (e.hackathon ? 2 : 1), 0);
            const rows = whole ? 1 : Math.max(2, Math.ceil(cells / 2));
            return (
              <div className="yr" key={year}>
                <div className={`ax${year === currentYear ? " now" : ""}`}><i /></div>
                <div className="yh">
                  <h3>{year}</h3>
                  {year === currentYear && <span className="pill amber">NOW</span>}
                  <span>{items.length} build{items.length === 1 ? "" : "s"}</span>
                </div>
                <ul className="ygrid" style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}>
                  {items.map((e) => (
                    <li key={e.id}><Tile e={e} whole={whole} /></li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className="tl-fade" aria-hidden="true" />
      </div>
    </section>
  );
}
