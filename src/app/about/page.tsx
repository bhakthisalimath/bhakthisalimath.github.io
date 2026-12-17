import type { Metadata } from "next";
import Nav from "@/components/site/Nav";
import { aboutCopy } from "@/data/about";
import { homeCopy } from "@/data/home";

export const metadata: Metadata = {
  title: "About",
  description: "About Bhakthi Salimath: Computer Science at the University of Sydney, based in Sydney.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const edu = homeCopy.education.items;
  const posts = homeCopy.linkedin.posts;
  return (
    <>
      <Nav current="/about/" />
      <main id="content" className="wrap about">
        <div className="intro">
          <h1>About me</h1>
          {aboutCopy.intro.map((p) => <p key={p}>{p}</p>)}
        </div>
        <aside>
          <div className="box">
            <p className="label">Quick facts</p>
            <ul>{aboutCopy.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
          <div className="box">
            <p className="label">Education</p>
            {edu.map((e) => (
              <div className="edu" key={e.school}>
                <b>{e.school}</b>
                <span>{e.degree}</span>
                <span className="mono" style={{ fontSize: 13, color: "var(--mute)" }}>{e.period}</span>
              </div>
            ))}
          </div>
          <div className="box">
            <p className="label">On LinkedIn</p>
            <ul>{posts.map((p) => <li key={p.href}><a href={p.href} rel="noopener">{p.title} ↗</a></li>)}</ul>
          </div>
        </aside>
      </main>
    </>
  );
}
