import { Link } from "react-router-dom";
import SignUp from "./SignUp";

const testimonials = [
  {
    name: "Rithik",
    img: "/team/rithik.png",
    quote: "MedSensei was instrumental in helping me plan my MCAT study strategy. They created a personalized schedule that fit my needs. Thanks to their support, I felt much more confident heading into the exam.",
    credit: "525 MCAT scorer"
  },
  {
    name: "Sarah",
    img: "/team/sarah.png",
    quote: "MedSensei helped me prepare for my first traditional interview, tailoring my responses to each school's mission. Their question bank and continued encouragement helped me confidently ace my interviews.",
    credit: "Medical Student at Sidney Kimmel Medical College"
  },
  {
    name: "Ethan",
    img: "/team/ethan.png",
    quote: "MedSensei's detailed, timely feedback on my secondary essays played a big role in earning interviews at my top-choice medical schools. MedSensei did more than provide another set of eyes on my essays. I received critical feedback that helped convey the full power of my stories to admissions committees.",
    credit: "Successful Med School Applicant"
  },
  {
    name: "Tulsi",
    img: "/team/tulsi.jpg",
    quote: "MedSensei provided quick, targeted feedback that helped me focus on the key points in my secondary essays while still preserving my own voice. Their support gave me greater confidence throughout my application cycle, and I'm so grateful for their guidance.",
    credit: "Medical School Applicant"
  }
];

export default function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <img src="/hero.png" alt="" className="hero-image" />
        <div className="hero-overlay"></div>
        <div className="hero-gradient"></div>
        <div className="hero-content">
          <h1><span className="brand">MedSensei</span></h1>
          <br />
          <h2>Equitable Application Advising</h2>
          <p className="hero-subtitle">
            Personalized guidance for aspiring physicians.
            <br/>
            Navigate medical school applications with expert, human support.
            <br/>
            {/* <span className="free-text">Everything is FREE</span> */}
          </p>
          {/* <Link to="/signup" className="cta-button">Sign Up</Link> */}
        </div>
      </section>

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
            MedSensei is the public-facing name of MEDSENSEI NONPROFIT INC., a
            registered 501(c)(3) nonprofit organization providing free
            educational support to medical school applicants nationwide.
          </p>
        </section>
      </div>

      {/* SENSEI CYCLE */}
      <div className="mission-container sensei-cycle-container">
        <section className="mission">
          <img
            src="/sensei-cycle.svg"
            alt="The Sensei Cycle — students become future Senseis"
            className="sensei-cycle-graphic"
          />
          <p>
            MedSensei is built to grow through mentorship.
          </p>
          <p>
            Each year, we help applicants get into medical school. Once they
            succeed, they have the chance to come back as Senseis and guide
            the next class of students through the same process.
          </p>
          <p className="emphasis">
            Applicants get in. Students become Senseis. Senseis help the next generation.
          </p>
          <br/>
        </section>
      </div>

      {/* SERVICES */}
      {/* <section className="cards-container">
        <div className="card">
          <h3>Applicants</h3>
          <ul>
            <li>Personalized 1:1 guidance</li>
            <li>School list development</li>
            <li>Mock interviews & feedback</li>
          </ul>
        </div>

        <div className="card">
          <h3>MCAT Planning</h3>
          <ul>
            <p>
              <li>Comprehensive study planning</li>
              <li>AAMC-aligned resources</li>
              <li>Personalized to <strong>you</strong></li>
            </p>
          </ul>
        </div>

        <div className="card">
          <h3>Senseis</h3>
          <ul>
            <li>Mentor 2–5 applicants</li>
            <li>Flexible time commitment</li>
            <li>Optional MCAT advising</li>
          </ul>
        </div>
      </section> */}

      <SignUp />

      {/* TESTIMONIALS — auto-scrolling marquee; list rendered twice for a seamless loop */}
      <section className="testimonials">
        <h2>Testimonials</h2>

        <div className="testimonial-marquee">
          <div className="testimonial-track">
            {[...testimonials, ...testimonials].map((t, i) => {
              const isDuplicate = i >= testimonials.length;
              return (
                <div
                  className="testimonial-card"
                  key={i}
                  aria-hidden={isDuplicate ? "true" : undefined}
                >
                  <img
                    src={t.img}
                    alt={isDuplicate ? "" : t.name}
                    className="testimonial-avatar"
                  />
                  <p>“{t.quote}”</p>
                  <span className="author">
                    -  {t.name}, <strong>{t.credit}</strong>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DONATION */}
      {/* <section className="donation">
        <h2>Pay It Forward</h2>
        <p>
          If you found MedSensei helpful and would like to donate, you’re welcome
          to do so. <strong>100% of donations</strong> are directed toward
          humanitarian causes around the world.
        </p>

        <a
          href="https://givebutter.com/R3LjRq"
          target="_blank"
          rel="noopener noreferrer"
          className="donate-button"
        >
          Donate Now
        </a>
      </section> */}
    </div>
  );
}
