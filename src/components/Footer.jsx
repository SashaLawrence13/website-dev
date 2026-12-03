import { Link } from "react-router-dom";
import { ORG } from "../config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand brand-light">Med<span>Sensei</span></div>
          <p className="footer-tag">
            Free, 1:1 medical school application advising and MCAT strategy from people who just got in.
          </p>
        </div>
        <div className="footer-col">
          <h4>Explore</h4>
          <Link to="/process">How it works</Link>
          <Link to="/team">Team</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/faq">FAQ</Link>
        </div>
        <div className="footer-col">
          <h4>Get started</h4>
          <Link to="/signup?track=application">Application help</Link>
          <Link to="/signup?track=mcat">MCAT planning</Link>
          <Link to="/signup?track=sensei">Become a Sensei</Link>
        </div>
      </div>
      <div className="container footer-legal">
        <p>
          {ORG.name} is operated by {ORG.legal}, a registered 501(c)(3) nonprofit organization. EIN: {ORG.ein}
        </p>
        <p>© {new Date().getFullYear()} {ORG.legal} (doing business as {ORG.name}). All rights reserved.</p>
      </div>
    </footer>
  );
}
