import { Link } from "react-router-dom";
import { FaCheck, FaArrowRight, FaUserFriends, FaPenFancy, FaChartLine } from "react-icons/fa";
import { TESTIMONIALS } from "../data/team";
import { SIGNUP_OPTIONS, asset } from "../config";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <img src={asset("/hero.webp")} alt="" className="hero-bg" fetchPriority="high" decoding="async" />
        <div className="hero-shade" />
        <div className="container hero-inner">
          <span className="pill">501(c)(3) nonprofit · Everything is free</span>
          <h1>Get into medical school with a mentor who just did it.</h1>
          <p className="lede">
            Free 1:1 advising for the whole application: school list, essays, secondaries,
            interviews and a personal MCAT plan. From medical students who were in your seat last year.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-accent btn-lg">Sign up free <FaArrowRight /></Link>
            <Link to="/process" className="btn btn-ghost btn-lg">How it works</Link>
          </div>
          <ul className="hero-proof">
            <li><FaUserFriends /> Matched with your own Sensei</li>
            <li><FaPenFancy /> Essays, school list, interviews</li>
            <li><FaChartLine /> MCAT strategy built around you</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow">Why we exist</span>
            <h2>Leveling the playing field</h2>
            <p>
              The medical school application process is hard enough. Many pre-meds are pushed toward
              consulting services that cost <strong>tens of thousands of dollars</strong>.
            </p>
            <p>
              MedSensei was built to change that. We give every applicant personalized support so that
              <strong> every single applicant</strong> has a fair chance, regardless of socioeconomic status.
            </p>
            <p className="fine">
              MedSensei is the public-facing name of MEDSENSEI NONPROFIT INC., a registered 501(c)(3)
              nonprofit providing free educational support to medical school applicants nationwide.
            </p>
          </div>
          <div className="stat-grid">
            <div className="stat"><strong>$0</strong><span>Always. No tiers, no upsell.</span></div>
            <div className="stat"><strong>1:1</strong><span>A dedicated Sensei, not a group chat.</span></div>
            <div className="stat"><strong>1 to 3 days</strong><span>Turnaround on essay edits and emails.</span></div>
            <div className="stat"><strong>MD, DO, MD-PhD</strong><span>Senseis across every path.</span></div>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <span className="eyebrow">The Sensei cycle</span>
          <h2>Built to grow through mentorship</h2>
          <p className="section-lede">
            Each year we help applicants get in. Once they do, they can come back as Senseis and guide
            the next class through the same process.
          </p>
          <ol className="cycle">
            <li><span>1</span><h3>Applicants get in</h3><p>With a Sensei beside them for the whole cycle.</p></li>
            <li><span>2</span><h3>Students become Senseis</h3><p>They know exactly what worked, because it just did.</p></li>
            <li><span>3</span><h3>Senseis help the next generation</h3><p>And the circle gets bigger every year.</p></li>
          </ol>
        </div>
      </section>

      <section className="section" id="help">
        <div className="container">
          <span className="eyebrow">What you get</span>
          <h2>Pick the help you need</h2>
          <div className="offer-grid">
            {SIGNUP_OPTIONS.map(o => (
              <article className="offer" key={o.key}>
                <h3>{o.title}</h3>
                <p>{o.tagline}</p>
                <ul className="checks">
                  {o.points.map(p => <li key={p}><FaCheck />{p}</li>)}
                </ul>
                <Link to={`/signup?track=${o.key}`} className="btn btn-primary">{o.button}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <span className="eyebrow">Testimonials</span>
          <h2>From people who went through it</h2>
        </div>
        <div className="container quotes">
          {TESTIMONIALS.map(t => (
            <figure className="quote" key={t.name}>
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <img src={asset(t.img)} alt="" loading="lazy" decoding="async" />
                <div><strong>{t.name}</strong><span>{t.credit}</span></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Ready when you are.</h2>
          <p>Five minutes to sign up. A Sensei reaches out from there.</p>
          <Link to="/signup" className="btn btn-accent btn-lg">Sign up free <FaArrowRight /></Link>
        </div>
      </section>
    </div>
  );
}
