const EMAIL = "bhakthisalimath@gmail.com";

export default function Footer() {
  return (
    <footer id="contact" className="foot wrap">
      <div>
        <h2>Let’s talk.</h2>
        <p className="mail">{EMAIL}</p>
      </div>
      <div className="links">
        <a className="btn amber" href={`mailto:${EMAIL}`}>Email me</a>
        <a className="btn" href="https://www.linkedin.com/in/bhakthisalimath/" rel="noopener">LinkedIn ↗</a>
        <a className="btn" href="https://github.com/bhakthisalimath" rel="noopener">GitHub ↗</a>
      </div>
      <small>© {new Date().getFullYear()} Bhakthi Salimath · Sydney</small>
    </footer>
  );
}
