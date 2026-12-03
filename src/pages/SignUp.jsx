import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaCheck, FaExternalLinkAlt } from "react-icons/fa";
import { SIGNUP_OPTIONS } from "../config";

export default function SignUp() {
  const [params, setParams] = useSearchParams();
  const initial = SIGNUP_OPTIONS.find(o => o.key === params.get("track")) || SIGNUP_OPTIONS[0];
  const [choice, setChoice] = useState(initial);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => { setLoaded(false); }, [choice]);

  const pick = (o) => {
    setChoice(o);
    setParams({ track: o.key }, { replace: true });
  };

  const embedUrl = choice.url + (choice.url.includes("?") ? "&" : "?") + "embedded=true";

  return (
    <div className="page signup">
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Sign up</span>
          <h1>Get started with MedSensei</h1>
          <p>Pick the one that fits where you are. <strong>Everything is free.</strong></p>
        </div>
      </header>
      <div className="container">
        <div className="segmented segmented-3" role="tablist" aria-label="What do you need">
          {SIGNUP_OPTIONS.map(o => (
            <button key={o.key} role="tab" aria-selected={choice.key === o.key} onClick={() => pick(o)}>
              {o.label}
            </button>
          ))}
        </div>

        <div className="signup-grid">
          <aside className="signup-info">
            <h2>{choice.title}</h2>
            <p>{choice.tagline}</p>
            <ul className="checks">
              {choice.points.map(p => <li key={p}><FaCheck />{p}</li>)}
            </ul>
            <a className="text-link" href={choice.url} target="_blank" rel="noopener noreferrer">
              Open the form in a new tab <FaExternalLinkAlt />
            </a>
          </aside>
          <div className={`form-frame ${loaded ? "is-loaded" : ""}`}>
            {!loaded && <div className="form-loading">Loading the form…</div>}
            <iframe
              key={choice.key}
              title={`${choice.title} form`}
              src={embedUrl}
              onLoad={() => setLoaded(true)}
              loading="eager"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
