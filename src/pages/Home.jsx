import { Link } from "react-router-dom";
import SignUp from "./SignUp";
import { TESTIMONIALS } from "../data/team";
import { SIGNUP_OPTIONS, asset } from "../config";
import { flags } from "../decisions";

function OldHero() {
  return (
    <section className="hero">
      <img src={asset("/hero.webp")} alt="" className="hero-image" fetchPriority="high" decoding="async" />
      <div className="hero-overlay"></div>
      <div className="hero-gradient"></div>
      <div className="hero-content hero-content-old">
        <h1 className="hero-brand"><span className="brand">MedSensei</span></h1>
        <h2>Equitable Application Advising</h2>
        <p className="hero-subtitle">
          Personalized guidance for aspiring physicians.
          <br />
          Navigate medical school applications with expert, human support.
        </p>
        <div className="hero-actions">
          <Link to="/signup" className="cta-button">Sign Up, it's free</Link>
          <Link to="/process" className="ghost-button">See how it works</Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="home">
      {/* HERO */}
      {flags.hero === "old" ? <OldHero /> : (
      <section className="hero">
        <img src={asset("/hero.webp")} alt="" className="hero-image" fetchPriority="high" decoding="async" />
        <div className="hero-overlay"></div>
        <div className="hero-gradient"></div>
        <div className="hero-content">
          <span className="hero-pill">501(c)(3) nonprofit · Always free</span>
          <h1>Get into medical school with a mentor who just did it.</h1>
          <p className="hero-subtitle">
            Free 1:1 advising for the whole application: school list, essays, secondaries,
            interviews and a personal MCAT plan. From medical students who were in your seat last year.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="cta-button">Sign up free</Link>
            <Link to="/process" className="ghost-button">See how it works</Link>
          </div>
          <ul className="hero-proof">
            <li>Matched with your own Sensei</li>
            <li>Essays, school list, interviews</li>
            <li>MCAT strategy built around you</li>
          </ul>
        </div>
      </section>
      )}

      {/* WHAT YOU GET */}
      {flags.offer !== "drop" && (
      <section className="offer-strip" aria-labelledby="offer-heading">
        <h2 id="offer-heading">Pick the help you need</h2>
        <div className="offer-grid">
          {SIGNUP_OPTIONS.map((o) => (
            <article className="offer-card" key={o.key}>
              <h3>{o.title}</h3>
              <p>{o.tagline}</p>
              <ul>
                {o.points.slice(0, 3).map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <Link to={`/signup?track=${o.key}`} className="offer-link">{o.button} →</Link>
            </article>
          ))}
        </div>
      </section>
      )}

      {/* MISSION */}
      <div className="mission-container">
        <section className="mission">
          <h2>Leveling the Playing Field</h2>
          <p>
            The medical school application process is undoubtedly challenging.
            Many pre-meds are pushed toward expensive consulting services that
            can cost <strong>tens of thousands of dollars</strong>.
          </p>
          <p>
            MedSensei was built to change that. We provide
            personalized application support so that <strong>every single applicant </strong>
            has a fair chance, regardless of socioeconomic status.
          </p>
          <p className="emphasis">
            <span className="free-text">Everything is free.</span>
          </p>
          <p className="nonprofit-note">
            MedSensei is the public-facing name of MEDSENSEI NONPROFIT INC., a registered 501(c)(3)
            nonprofit organization providing free educational support to medical school applicants nationwide.
          </p>
        </section>
      </div>

      {/* SENSEI CYCLE */}
      <div className="mission-container sensei-cycle-container">
        <section className="mission">
          <a className="sensei-cycle-link" href={asset("/sensei-cycle.webp")} target="_blank" rel="noopener noreferrer">
          <img
            src={asset("/sensei-cycle.webp")}
            alt="The Sensei Cycle: applicants get in, students become Senseis, Senseis help the next generation"
            className="sensei-cycle-graphic"
            loading="lazy"
            decoding="async"
            width="1600"
            height="900"
          />
            <span>Tap to open the full-size diagram</span>
          </a>
          <p>MedSensei is built to grow through mentorship.</p>
          <p>
            Each year, we help applicants get into medical school. Once they
            succeed, they have the chance to come back as Senseis and guide
            the next class of students through the same process.
          </p>
          <p className="emphasis">
            Applicants get in. Students become Senseis. Senseis help the next generation.
          </p>
        </section>
      </div>

      <SignUp embedded={false} />

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2>Testimonials</h2>
        <div className="testimonial-marquee">
          <div className="testimonial-track">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => {
              const copy = i >= TESTIMONIALS.length;
              return (
                <div className="testimonial-card" key={i} aria-hidden={copy ? "true" : undefined}>
                  <img src={asset(t.img)} alt={copy ? "" : t.name} className="testimonial-avatar" loading="lazy" decoding="async" width="125" height="125" />
                  <p>“{t.quote}”</p>
                  <span className="author">-  {t.name}, <strong>{t.credit}</strong></span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
