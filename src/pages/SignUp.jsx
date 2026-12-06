import { useEffect, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SIGNUP_OPTIONS } from "../config";

// Used twice: as a section on the home page (embedded = false) and as the
// /signup page, where the chosen form opens right on the page.
export default function SignUp({ embedded = true }) {
  const [params, setParams] = useSearchParams();
  const track = embedded ? params.get("track") : null;
  const chosen = SIGNUP_OPTIONS.find((o) => o.key === track) || null;
  const formRef = useRef(null);

  // Scroll to the form after the page has settled (App's ScrollToTop runs first).
  useEffect(() => {
    if (!chosen) return;
    const t = setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(t);
  }, [chosen]);

  const embedUrl = chosen ? chosen.url + (chosen.url.includes("?") ? "&" : "?") + "embedded=true" : null;

  return (
    <section className="signup-page" id="signup">
      <div className="signup-header">
        {embedded ? <h1>Get Started with MedSensei</h1> : <h2>Get Started with MedSensei</h2>}
        <p>Choose the option that best fits where you are in your medical journey.</p>
        <p><span className="free-text">Everything is free.</span></p>
      </div>

      <div className="cards-container">
        {SIGNUP_OPTIONS.map((o) => (
          <div key={o.key} className={`card signup-card ${chosen?.key === o.key ? "is-chosen" : ""}`}>
            <h2>📋 {o.title}</h2>
            <p>{o.tagline}</p>
            <ul className="checklist">
              {o.points.map((pt) => <li key={pt}>✓ {pt}</li>)}
            </ul>
            {embedded ? (
              <button type="button" className="signup-button" onClick={() => setParams({ track: o.key })}>
                {o.button}
              </button>
            ) : (
              <Link to={`/signup?track=${o.key}`} className="signup-button">{o.button}</Link>
            )}
          </div>
        ))}
      </div>

      {chosen && (
        <div className="signup-form" ref={formRef}>
          <div className="signup-form-head">
            <h2>{chosen.title}</h2>
            <a href={chosen.url} target="_blank" rel="noopener noreferrer">Open the form in a new tab ↗</a>
          </div>
          <iframe
            key={chosen.key}
            src={embedUrl}
            title={`${chosen.title} sign-up form`}
            loading="lazy"
          >
            Loading…
          </iframe>
        </div>
      )}
    </section>
  );
}
