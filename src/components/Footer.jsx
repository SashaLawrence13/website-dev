import { Link } from "react-router-dom";
import { ORG } from "../config";

export default function Footer() {
  return (
    <footer>
      <nav className="footer-links" aria-label="Footer">
        <Link to="/process">Process</Link>
        <Link to="/team">Team</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/faq">FAQ</Link>
        <Link to="/signup">Sign Up</Link>
        <a href={`mailto:${ORG.email}`}>Contact</a>
      </nav>
      <p className="footer-disclosure">
        MedSensei is operated by {ORG.legal}, a registered 501(c)(3) nonprofit organization. EIN: {ORG.ein}
      </p>
      <p className="footer-copyright">
        © {new Date().getFullYear()} {ORG.legal} (doing business as MedSensei). All rights reserved.
      </p>
    </footer>
  );
}
