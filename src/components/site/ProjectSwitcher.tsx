"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type SwItem = { repo: string; name: string; href: string; year: number; hackathon: boolean; oneLine: string; meta: string; img?: string; contain?: boolean; tag: string };

/**
 * Floating "All projects" panel on every project page.
 * Lists every project by name and year; hovering or focusing a name previews it.
 * Escape closes it and returns focus to the button.
 */
export default function ProjectSwitcher({ items, current, sections }: { items: SwItem[]; current: string; sections: { id: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [pv, setPv] = useState(current);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const cur = panel.current?.querySelector<HTMLElement>("a.cur");
    cur?.scrollIntoView({ block: "center" });
    cur?.focus({ preventScroll: true });
    const onDown = (e: PointerEvent) => {
      if (!panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, current]);

  const p = items.find((x) => x.repo === pv) ?? items[0];
  const byYear = [...new Set(items.map((x) => x.year))].sort((a, b) => b - a);

  return (
    <>
      <button ref={btn} type="button" className="sw-btn" aria-expanded={open} aria-controls="switcher" onClick={() => { if (!open) setPv(current); setOpen(!open); }}>
        All projects <span className="n">{items.length}</span>
      </button>
      <div ref={panel} id="switcher" className="sw" role="dialog" aria-label="All projects" hidden={!open}>
        <div className="head">
          <p>Jump to a project</p>
          <button type="button" aria-label="Close" onClick={() => { setOpen(false); btn.current?.focus(); }}>×</button>
        </div>
        <nav className="list" aria-label="Projects" onMouseLeave={() => setPv(current)}>
          {sections.length > 0 && (
            <>
              <h3>ON THIS PAGE</h3>
              <div className="on-page">
                {sections.map((s) => (
                  <a key={s.id} href={`#${s.id}`} onClick={() => setOpen(false)}>{s.label}</a>
                ))}
              </div>
            </>
          )}
          {byYear.map((y) => (
            <div key={y}>
              <h3>{y}</h3>
              <ul>
                {items.filter((x) => x.year === y).map((x) => (
                  <li key={x.repo}>
                    <Link
                      href={x.href}
                      className={`${x.hackathon ? "hk " : ""}${x.repo === current ? "cur " : ""}${x.repo === pv ? "act" : ""}`}
                      aria-current={x.repo === current ? "page" : undefined}
                      onMouseEnter={() => setPv(x.repo)}
                      onFocus={() => setPv(x.repo)}
                    >
                      <span className="dot" aria-hidden="true" />
                      <span>{x.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="pv" aria-live="polite">
          <div className="ph">
            {p.img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.img} alt="" className={p.contain ? "contain" : undefined} />
            ) : (
              <span className="term">$ {p.tag}</span>
            )}
          </div>
          <b>{p.name}</b>
          <p className="meta">{p.meta}</p>
          <p className="one">{p.oneLine}</p>
          {p.repo !== current ? (
            <Link href={p.href} className="btn solid open">Open {p.name.length > 24 ? "project" : p.name} →</Link>
          ) : (
            <p className="meta open">You are here</p>
          )}
        </div>
      </div>
    </>
  );
}
