import type { CSSProperties } from 'react';

/** footer: large wordmark with a stripe band, footer links, social links, copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="l-grain" data-8b-section="footer">
      <div className="l-wrap">
        <p className="m-text-2 ft-word" style={{ '--len': "7" } as CSSProperties} aria-hidden="true">Spinway</p>
        {" "}
        <span className="m-stripes" aria-hidden="true" data-8b-motion="stripes" data-8b-enter="92%" />
        {" "}
        <div className="ft-row">
          <nav aria-label="Footer">
            <ul className="ft-links" data-8b-items=":scope > li">
              <li>
                <a className="m-link-2" href="#sessions">Sessions</a>
              </li>
              <li>
                <a className="m-link-2" href="#lessons">Lessons</a>
              </li>
              <li>
                <a className="m-link-2" href="#parties">Parties</a>
              </li>
              <li>
                <a className="m-link-2" href="#faq">Questions</a>
              </li>
              <li>
                <a className="m-link-2" href="#contact">Visit</a>
              </li>
            </ul>
          </nav>
          <ul className="ft-links" data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link-2" href="https://www.facebook.com/">Facebook</a>
            </li>
          </ul>
        </div>
        <p className="ft-small">© 2026 Spinway Roller Rink, 100 Example Avenue, Bellmont. Skating since 1976. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
    </footer>
  );
}
