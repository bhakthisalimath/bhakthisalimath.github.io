import Link from "next/link";
import Nav from "@/components/site/Nav";
import HeroWall from "@/components/site/HeroWall";
import Timeline from "@/components/site/Timeline";
import AutoVideo from "@/components/site/AutoVideo";
import { Thumb, eventLine, ytLoopSrc } from "@/components/site/Thumb";
import { entries, hackathons, years, findEntry, UPCOMING, UPCOMING_YEAR, CURRENT_YEAR, type Entry } from "@/data/catalog";

const WALL = [
  "bitesavr-grocery-price-comparison",
  "clueless-ai-wardrobe-platform",
  "Inkball-Physics-Engine",
  "Byte_Love",
  "Spayce",
  "minesweeper-java-processing",
  "trivianet-distributed-trivia-platform",
  "Holiday-booking-system",
  "stdchip-architecture-simulator",
];

function CardMedia({ e }: { e: Entry }) {
  return (
    <div className="shot">
      <span className="media">
        <Thumb e={e} alt={e.poster?.alt ?? ""} />
        {e.video ? (
          <AutoVideo src={e.video} poster={e.poster?.src} label={`${e.name} demo`} />
        ) : e.youtube ? (
          <iframe src={ytLoopSrc(e.youtube)} title={`${e.name} demo`} loading="lazy" tabIndex={-1} aria-hidden="true" allow="autoplay; encrypted-media" />
        ) : null}
        {(e.video || e.youtube) && <span className="live" aria-hidden="true">● DEMO</span>}
      </span>
    </div>
  );
}

export default function Home() {
  const wall = WALL.map(findEntry).filter((e): e is Entry => Boolean(e));
  const [lead, ...rest] = hackathons;
  const awards = hackathons.filter((e) => e.award).map((e) => `${e.event} ${e.award}`);

  return (
    <>
      <Nav current="/" />
      <main id="content">
        <header className="hero wrap">
          <div className="floor" aria-hidden="true" />
          <div className="intro">
            <p className="kicker">SOFTWARE ENGINEER · SYDNEY</p>
            <h1>Bhakthi<br />Salimath</h1>
            <p className="lede">
              I build computer vision, full-stack web and iOS apps, often in a weekend at a hackathon. Computer Science at
              the University of Sydney, graduating Nov 2027.
            </p>
            <div className="ctas">
              <Link href="#work" className="btn solid big">See my work</Link>
              <Link href="/projects/" className="btn big">All {entries.length} projects</Link>
            </div>
            <p className="hint">Hover or Tab through the wall to preview a project.<br />Gold frames are hackathon builds.</p>
          </div>
          <div className="stage">
            <HeroWall items={wall} featured="Spayce" />
          </div>
        </header>

        <section aria-label="Quick facts" className="wrap">
          <div className="facts">
            <div><p className="label">Looking for</p><p>SWE internship or graduate role</p></div>
            <div><p className="label">Studying</p><p>BAdvComp (CS), University of Sydney</p></div>
            <div><p className="label">Graduating</p><p>Nov 2027</p></div>
            <div><p className="label">Based in</p><p>Sydney, Australia · full work rights</p></div>
            <div><p className="label">Hackathons</p><p>{hackathons.length} builds{awards.length ? ` · ${awards.join(", ")}` : ""}</p></div>
            <div><p className="label">Also</p><p>GDSC × ENGO challenge, 1st place</p></div>
            <div style={{ flexDirection: "row", gap: 10 }}>
              <Link href="#contact" className="btn amber">Contact</Link>
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="hk-h" className="wrap">
          <div className="shead">
            <h2 id="hk-h">Hackathons</h2>
            <p className="sub">{hackathons.length} builds · {hackathons[hackathons.length - 1]?.year}–{lead?.year} · newest first</p>
          </div>
          <div className="hk-list">
            {lead && (
              <article className="feature">
                <div className="body">
                  <div>
                    <div className="chips">
                      {eventLine(lead) && <span className="chip ev">{eventLine(lead)}</span>}
                      <span className="chip">{lead.period}</span>
                    </div>
                    <h3>{lead.name}</h3>
                    <p className="one">{lead.oneLine}</p>
                    {lead.myPart && (
                      <div className="mypart"><p className="label">My part</p><p>{lead.myPart}</p></div>
                    )}
                  </div>
                  <div className="chips" style={{ gap: 10 }}>
                    <Link href={lead.href} className="btn solid">Open project</Link>
                    <a href={lead.github} className="btn" rel="noopener">GitHub ↗</a>
                  </div>
                </div>
                <CardMedia e={lead} />
              </article>
            )}
            <div className="cards3">
              {rest.map((e) => (
                <article className="card" key={e.id}>
                  <CardMedia e={e} />
                  <div className="body">
                    <div className="chips">
                      {eventLine(e) && <span className="chip ev">{eventLine(e)}</span>}
                      <span className="chip">{e.period}</span>
                    </div>
                    <h3><Link href={e.href}>{e.name}</Link></h3>
                    <p className="one">{e.oneLine}</p>
                    {e.myPart && <p className="part"><span className="label">My part </span>{e.myPart}</p>}
                    <span className="more" aria-hidden="true">Open project →</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Timeline years={years} upcoming={UPCOMING} upcomingYear={UPCOMING_YEAR} currentYear={CURRENT_YEAR} total={entries.length} />
      </main>
    </>
  );
}
