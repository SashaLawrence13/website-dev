import { Link } from "react-router-dom";
import { FAQS } from "../data/team";

export default function FAQ() {
  return (
    <div className="page">
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">FAQ</span>
          <h1>Frequently asked questions</h1>
        </div>
      </header>
      <div className="container narrow">
        {FAQS.map(({ q, a }) => (
          <details className="faq" key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <p className="center fine">Something else? <Link to="/signup" className="text-link">Sign up</Link> and ask your Sensei.</p>
      </div>
    </div>
  );
}
