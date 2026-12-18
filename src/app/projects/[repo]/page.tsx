import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/site/Nav";
import DemoPlayer, { type DemoSource } from "@/components/site/DemoPlayer";
import ProjectSwitcher, { type SwItem } from "@/components/site/ProjectSwitcher";
import { eventLine } from "@/components/site/Thumb";
import { entries, findEntry, type Entry, type Media } from "@/data/catalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map((e) => ({ repo: e.repo }));
}

type Props = { params: Promise<{ repo: string }> };

function describe(e: Entry) {
  const ev = eventLine(e);
  return `${e.oneLine}${ev ? ` Built at ${ev}.` : ""} ${e.tech.slice(0, 4).join(", ")}.`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { repo } = await params;
  const e = findEntry(repo);
  if (!e) return {};
  const description = describe(e);
  return {
    title: e.name,
    description,
    alternates: { canonical: e.href },
    openGraph: { title: `${e.name} · Bhakthi Salimath`, description, url: e.href, type: "article", images: [{ url: `/og/${e.repo}.png`, width: 1200, height: 630, alt: `${e.name}: ${e.oneLine}` }] },
    twitter: { card: "summary_large_image", title: `${e.name} · Bhakthi Salimath`, description, images: [`/og/${e.repo}.png`] },
  };
}

function Gallery({ items }: { items: Media[] }) {
  return (
    <div className={`gal${items.length === 2 ? " two" : ""}`}>
      {items.map((m) => (
        <figure key={m.src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={m.src} alt={m.alt} loading="lazy" decoding="async" className={m.position === "contain" ? "contain" : undefined} style={m.position && m.position !== "contain" ? { objectPosition: m.position } : undefined} />
          {m.caption && <figcaption>{m.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { repo } = await params;
  const e = findEntry(repo);
  if (!e) notFound();

  const i = entries.indexOf(e);
  const newer = entries[i - 1];
  const older = entries[i + 1];
  const ev = eventLine(e);

  const sources: DemoSource[] = [];
  if (e.video) sources.push({ label: "Product demo", kind: "video", src: e.video, poster: e.poster?.src });
  if (e.youtube && !e.video) sources.push({ label: "Demo video", kind: "youtube", src: e.youtube });
  if (e.youtube2) sources.push({ label: "Elevator pitch", kind: "youtube", src: e.youtube2 });

  const sections = [
    { id: "demo", label: "Demo" },
    ...(e.shots.length ? [{ id: "gallery", label: "Screenshots" }] : []),
    { id: "built", label: "What I built" },
    ...(e.photos.length ? [{ id: "event", label: "At the event" }] : []),
  ];

  const sw: SwItem[] = entries.map((x) => ({
    repo: x.repo,
    name: x.name,
    href: x.href,
    year: x.year,
    hackathon: x.hackathon,
    oneLine: x.oneLine,
    meta: [eventLine(x) || x.role, x.period].join(" · "),
    img: x.poster?.src,
    contain: x.poster?.position === "contain",
    tag: x.tag,
  }));

  const learnedTech = new Set(e.learnedTech.map((t) => t.toLowerCase()));
  const roleText = e.hackathon ? e.role.replace(/^Hackathon Project \((.*)\)$/, "Hackathon · $1") : e.role;

  return (
    <>
      <Nav crumb={e.name} />
      <main id="content" className="wrap">
        <header className="p-head">
          <div className="main">
            <div className="chips">
              {ev && <span className="chip ev">{ev}</span>}
              <span className="chip">{roleText}</span>
              <span className="chip">{e.period}</span>
            </div>
            <h1>{e.name}</h1>
            <p className="one">{e.oneLine}</p>
          </div>
          <aside>
            {e.myPart && (
              <div><p className="label">My part</p><p style={{ fontSize: 17, lineHeight: 1.45 }}>{e.myPart}</p></div>
            )}
            <div className="row">
              <a className="btn solid" href={e.github} rel="noopener">GitHub repo ↗</a>
              {e.eventLink && <a className="btn" href={e.eventLink.href} rel="noopener">{e.eventLink.label} ↗</a>}
              {e.linkedin.map((l) => (
                <a key={l.href} className="btn" href={l.href} rel="noopener">LinkedIn post ↗</a>
              ))}
            </div>
          </aside>
        </header>

        <section aria-label="Summary" className="strip">
          <div><p className="label">Role</p><p>{roleText}</p></div>
          <div><p className="label">When</p><p>{e.period}</p></div>
          <div><p className="label">{e.hackathon ? "Event" : "Type"}</p><p>{ev || (e.role.startsWith("Group") ? "Group project" : "Solo project")}</p></div>
          <div><p className="label">Core stack</p><p>{e.tech.slice(0, 4).join(" · ")}</p></div>
        </section>

        <section id="demo" aria-label="Demo">
          {sources.length ? (
            <DemoPlayer sources={sources} title={e.name} />
          ) : e.terminal ? (
            <figure className="tty">
              <div className="tty-bar" aria-hidden="true"><i /><i /><i /><span>{e.repo}</span></div>
              <pre aria-label={`A run of ${e.name} in the terminal`}>
                {e.terminal.text.split("\n").map((l, k) => (
                  <span key={k} className={/^[$>] /.test(l) ? "in" : undefined}>{l}{"\n"}</span>
                ))}
              </pre>
              <figcaption>{e.terminal.caption} <a href={e.github} rel="noopener">Run it yourself: code on GitHub ↗</a></figcaption>
            </figure>
          ) : (
            <div className="demo nodemo">
              <span className="term">$ {e.tag}</span>
              <p>No video for this one yet. The code, README and run instructions are on GitHub.</p>
              <a className="btn solid" href={e.github} rel="noopener">Open {e.repo} on GitHub ↗</a>
            </div>
          )}
        </section>

        {e.shots.length > 0 && (
          <section id="gallery" aria-labelledby="gal-h" className="p-sec">
            <h2 id="gal-h">Inside the app</h2>
            <Gallery items={e.shots} />
          </section>
        )}

        <section id="built" aria-label="What I built" className="p-sec">
          <div className="cols">
            <div>
              <h2>What I built</h2>
              <ul>{e.built.map((b) => <li key={b}>{b}</li>)}</ul>
            </div>
            <div>
              <h2>{e.learned ? "One thing I learned" : "Overview"}</h2>
              <p className="txt">{e.learned ?? e.summary}</p>
            </div>
            <div>
              <h2>Tech</h2>
              <p className="label">Used</p>
              <div className="chips">
                {e.tech.filter((t) => !learnedTech.has(t.toLowerCase())).map((t) => <span key={t} className="chip tech">{t}</span>)}
              </div>
              {e.learnedTech.length > 0 && (
                <>
                  <p className="label" style={{ color: "var(--grn)" }}>Learned for this</p>
                  <div className="chips">{e.learnedTech.map((t) => <span key={t} className="chip tech new">{t}</span>)}</div>
                </>
              )}
            </div>
          </div>
        </section>

        {e.photos.length > 0 && (
          <section id="event" aria-labelledby="ev-h" className="p-sec">
            <h2 id="ev-h">At the event</h2>
            <Gallery items={e.photos} />
          </section>
        )}

        <nav className="pn" aria-label="More projects">
          {newer ? (
            <Link href={newer.href} className="prev"><span className="label">← Newer</span><b>{newer.name}</b></Link>
          ) : <span />}
          {older ? (
            <Link href={older.href} className="next"><span className="label">Older →</span><b>{older.name}</b></Link>
          ) : <span />}
        </nav>
      </main>
      <ProjectSwitcher items={sw} current={e.repo} sections={sections} />
    </>
  );
}
