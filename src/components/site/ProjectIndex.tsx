"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type IxItem = { id: string; repo: string; name: string; href: string; year: number; hackathon: boolean; event: string; oneLine: string; tech: string[]; img?: string; contain?: boolean; tag: string };

/** Searchable list of every project. Also forwards old links like /projects?selected=<old-id>. */
export default function ProjectIndex({ items, aliases }: { items: IxItem[]; aliases: Record<string, string> }) {
  const [q, setQ] = useState("");
  const [f, setF] = useState("all");

  useEffect(() => {
    const sel = new URLSearchParams(window.location.search).get("selected");
    const repo = sel && aliases[sel.toLowerCase()];
    if (repo) window.location.replace(`/projects/${repo}/`);
  }, [aliases]);

  const years = [...new Set(items.map((x) => x.year))].sort((a, b) => b - a);
  const t = q.trim().toLowerCase();
  const shown = items.filter((x) => {
    if (f === "hk" && !x.hackathon) return false;
    if (/^\d{4}$/.test(f) && x.year !== Number(f)) return false;
    if (!t) return true;
    return [x.name, x.repo, x.event, x.oneLine, ...x.tech].join(" ").toLowerCase().includes(t);
  });

  const filters = [["all", "All"], ["hk", "Hackathons"], ...years.map((y) => [String(y), String(y)])];

  return (
    <>
      <div className="ix-tools">
        <label className="sr" htmlFor="ix-q">Search projects</label>
        <input id="ix-q" type="search" placeholder="Search by name, event or tech (e.g. Python, Flask, SYNCS)" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
        <div className="chips" role="group" aria-label="Filter">
          {filters.map(([k, l]) => (
            <button key={k} type="button" className="fchip" aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>
          ))}
        </div>
      </div>
      <p className="sr" aria-live="polite">{shown.length} projects shown</p>
      {shown.length ? (
        <ul className="ix">
          {shown.map((x) => (
            <li key={x.id}>
              <Link href={x.href}>
                <span className="th" aria-hidden="true">
                  {x.img ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={x.img} alt="" loading="lazy" className={x.contain ? "contain" : undefined} />
                  ) : (
                    <span className="term">$ {x.tag}</span>
                  )}
                </span>
                <span><b>{x.name}</b>{x.event && <span className="ev">{x.event}</span>}</span>
                <span className="one">{x.oneLine}</span>
                <span className="yr2">{x.year} · {x.tech.slice(0, 2).join(", ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="ix-empty">No projects match “{q}”. <button type="button" className="fchip" onClick={() => { setQ(""); setF("all"); }}>Clear search</button></p>
      )}
    </>
  );
}
