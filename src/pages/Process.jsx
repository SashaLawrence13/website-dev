import { useState } from "react";
import { Link } from "react-router-dom";
import ProcessFlow, { appSteps, mcatSteps } from "../components/ProcessFlow";
import { flags } from "../decisions";

const TRACKS = [
  { key: "app", label: "Application", steps: appSteps, intro: "From sign up to acceptance, one Sensei stays with you the whole cycle." },
  { key: "mcat", label: "MCAT strategy", steps: mcatSteps, intro: "A study plan built around your schedule, with check-ins along the way." },
];

export default function Process() {
  const [key, setKey] = useState("app");
  const track = TRACKS.find((t) => t.key === key);
  if (flags.process === "old") return <div className="process-page"><ProcessFlow /></div>;
  return (
    <div className="process-page process-revamp">
      <header className="process-head">
        <span className="eyebrow">How it works</span>
        <h1>Our Process</h1>
        <p>Every applicant is different, so we personalize the guidance. Here is the shape of it.</p>
      </header>

      <div className="track-tabs" role="tablist" aria-label="Choose a track">
        {TRACKS.map((t) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            aria-selected={t.key === key}
            className={t.key === key ? "is-active" : ""}
            onClick={() => setKey(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <p className="track-intro">{track.intro}</p>

      <ol className="timeline">
        {track.steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.title} style={{ "--step-color": s.color }}>
              <span className="tl-marker" aria-hidden="true">{Icon ? <Icon /> : i + 1}</span>
              <div className="tl-body">
                <span className="tl-step">Step {i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.content}</p>
                {s.link && <Link to={s.link} className="tl-link">Sign up →</Link>}
                {s.resourceLink && <Link to={s.resourceLink} className="tl-link">{s.resourceText || "Learn more →"}</Link>}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="process-cta">
        <p>Five minutes to sign up. A Sensei reaches out from there.</p>
        <Link to="/signup" className="cta-button">Sign up free</Link>
      </div>
    </div>
  );
}
