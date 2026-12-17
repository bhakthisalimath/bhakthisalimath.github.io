import type { Metadata } from "next";
import Nav from "@/components/site/Nav";
import ProjectIndex, { type IxItem } from "@/components/site/ProjectIndex";
import { eventLine } from "@/components/site/Thumb";
import { entries, aliases } from "@/data/catalog";

export const metadata: Metadata = {
  title: "All projects",
  description: "Every project by Bhakthi Salimath, newest first: hackathon builds, full-stack web apps, games and algorithms.",
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  const items: IxItem[] = entries.map((e) => ({
    id: e.id,
    repo: e.repo,
    name: e.name,
    href: e.href,
    year: e.year,
    hackathon: e.hackathon,
    event: eventLine(e),
    oneLine: e.oneLine,
    tech: e.tech,
    img: e.poster?.src,
    contain: e.poster?.position === "contain",
    tag: e.tag,
  }));
  return (
    <>
      <Nav current="/projects/" />
      <main id="content" className="wrap">
        <div className="shead" style={{ paddingTop: 56 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)" }}>All projects</h1>
            <p className="sub">{entries.length} projects · newest first · names match the GitHub repos</p>
          </div>
        </div>
        <ProjectIndex items={items} aliases={aliases} />
      </main>
    </>
  );
}
