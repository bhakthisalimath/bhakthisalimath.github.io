import Link from "next/link";

const LINKS = [
  { href: "/#work", label: "Work", small: true },
  { href: "/projects/", label: "All projects" },
  { href: "/about/", label: "About", small: true },
];

export default function Nav({ current, crumb }: { current?: string; crumb?: string }) {
  return (
    <header className="nav wrap">
      {crumb ? (
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/" className="home">bhakthi.salimath</Link>
          <span className="sep first" aria-hidden="true">/</span>
          <Link href="/projects/" className="up">projects</Link>
          <span className="sep" aria-hidden="true">/</span>
          <span aria-current="page">{crumb}</span>
        </nav>
      ) : (
        <Link href="/" className="home">bhakthi.salimath</Link>
      )}
      <nav aria-label="Main">
        <ul>
          {LINKS.map((l) => (
            <li key={l.href} className={l.small ? "hide-s" : undefined}>
              <Link href={l.href} aria-current={current === l.href ? "page" : undefined}>{l.label}</Link>
            </li>
          ))}
          <li><Link href="#contact" className="cta">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}
