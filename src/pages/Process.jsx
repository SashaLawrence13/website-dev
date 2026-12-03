import { useState } from "react";
import { Link } from "react-router-dom";
import { APP_STEPS, MCAT_STEPS } from "../data/team";

export default function Process() {
  const [tab, setTab] = useState("app");
  const steps = tab === "app" ? APP_STEPS : MCAT_STEPS;
  return (
    <div className="page">
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">How it works</span>
          <h1>Our process</h1>
          <p>We personalize guidance to each person. Here is the shape of it.</p>
        </div>
      </header>
      <div className="container">
        <div className="segmented" role="tablist">
          <button role="tab" aria-selected={tab === "app"} onClick={() => setTab("app")}>Application</button>
          <button role="tab" aria-selected={tab === "mcat"} onClick={() => setTab("mcat")}>MCAT strategy</button>
        </div>
        <ol className="timeline">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="tl-num">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.link && <Link to={s.link} className="text-link">{s.linkText} →</Link>}
              </div>
            </li>
          ))}
        </ol>
        <div className="center">
          <Link to="/signup" className="btn btn-primary btn-lg">Sign up free</Link>
        </div>
      </div>
    </div>
  );
}
