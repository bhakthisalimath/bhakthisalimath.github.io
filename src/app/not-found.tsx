import Link from "next/link";
import Nav from "@/components/site/Nav";
import LegacyRedirect from "@/components/site/LegacyRedirect";
import { aliases } from "@/data/catalog";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="content" className="wrap nf">
        <h1>That page isn’t here.</h1>
        <LegacyRedirect aliases={aliases} />
        <p style={{ color: "var(--ink3)", fontSize: 18 }}>Project links use the exact GitHub repo name, like /projects/Spayce/.</p>
        <div className="chips" style={{ gap: 10 }}>
          <Link className="btn solid" href="/projects/">All projects</Link>
          <Link className="btn" href="/">Home</Link>
        </div>
      </main>
    </>
  );
}
