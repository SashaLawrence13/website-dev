// src/pages/Team.jsx

const leadership = [
  {
    name: "Vikram Srinath",
    role: "Founder, Head Sensei",
    img: "/team/vikram.png",
    blurb: "M2 at UVA SOM | 522 MCAT | 3.97 GPA | 8 interviews → 4 acceptances | Trustee Scholar at Boston University",
    linkedin: "https://www.linkedin.com/in/vikram-srinath-48984b204/"
  },
  {
    name: "Emily Guo",
    role: "Lead DO/Social Media Sensei",
    img: "/team/emily.png",
    blurb: "M1 at NYIT COM | 3.88 SMP Boston University | 4/4 DO acceptances (Rowan, NYIT, MSU, Touro)",
    linkedin: "https://www.linkedin.com/in/emily-guo-1329a9379/"
  },
  {
    name: "Carter Taylor",
    role: "Lead Sensei",
    img: "/team/carter.png",
    blurb: "M2 at UVA SOM | 521 MCAT | 3 TMDSAS Interviews | Former VP of Pre-Med Mentoring Club | BYU",
    linkedin: "https://www.linkedin.com/in/carter-taylor-833616301/"
  },
  {
    name: "Rithik Rajasekar",
    role: "Lead MCAT Sensei",
    img: "/team/rithik.png",
    blurb: "M1 at Johns Hopkins SOM | 525 MCAT | 3.94 GPA | interviews at NYU, Hopkins, UPenn | Summa Cum Laude at UPitt",
    linkedin: "https://www.linkedin.com/in/rithik-rajasekar/"
  },
  {
    name: "Edward Stradling",
    role: "Lead Reinvention Sensei",
    img: "/team/edward.png",
    blurb: "M1 at UNM SOM | 2.76 uGPA → 4.00 Post-Bacc GPA → 8 Interviews | accepted USMD | Career changer from finance to medicine",
    linkedin: "https://www.linkedin.com/in/edward-stradling/"
  },
  {
    name: "Vignesh Senthilkumar",
    role: "Lead MD-PhD Sensei",
    img: "/team/vignesh.jpg",
    blurb: "MSTP at UVA SOM | UCLA Graduate",
    linkedin: null
  },
  {
    name: "Matt Gelin",
    role: "Lead Outreach Sensei",
    img: "/team/matt.png",
    blurb: "M2 at UVA SOM | Amherst College Graduate | 2 Gap Years | 12 Interviews → 8 Acceptances",
    linkedin: "https://www.linkedin.com/in/matthew-gelin-557202274/"
  },
  {
    name: "Alex Lin",
    role: "Lead Mentorship Sensei",
    img: "/team/alex.png",
    blurb: "M1 at Uniformed Services University (USUHS) | 5 Interviews | Firefighter/EMT Level 1 Trauma ED Tech | President of Phi Kappa Psi Fraternity at UVA",
    linkedin: "https://www.linkedin.com/in/alex-lin-755898132/"
  }
];

const senseis = [
  {
    name: "Sahana Lothumalla",
    role: "Sensei",
    img: "/team/sahana.png",
    blurb: "M1 at Texas Tech SOM | UMich Grad | Healthcare Consulting | 2026 Medical School Matriculant | Well-suited for students applying TMDSAS",
    linkedin: "https://www.linkedin.com/in/sahana-lothumalla/"
  },
  {
    name: "Sid Krishnakumar",
    role: "Sensei",
    img: "/team/sid.png",
    blurb: "M2 at UVA SOM | UVA Guides to Application Success | 6 MD Interviews",
    linkedin: "https://www.linkedin.com/in/siddharth-krishnakumar-a113071b3"
  },
  {
    name: "Dhruv Pillai",
    role: "Sensei",
    img: "/team/dhruv.jpg",
    blurb: "M2 at UVA SOM | Georgetown University Graduate",
    linkedin: null
  }
];

function TeamCard({ member }) {
  return (
    <div className="team-card-link">
      <img src={member.img} alt={member.name} className="team-photo" />
      <div className="team-info">
        <h3 className="team-name">
          {member.linkedin ? (
            <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
              {member.name}
            </a>
          ) : (
            member.name
          )}
        </h3>
        <p className="team-role">{member.role}</p>
        <p className="team-blurb">{member.blurb}</p>
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <div>
      <div className="team-header">
        <h1>Meet the Team</h1>
        <p>The Senseis dedicated to helping you get into medical school.</p>
      </div>

      <h2 className="team-section-title">Leadership Team</h2>
      <section className="team-container">
        {leadership.map(member => (
          <TeamCard key={member.name} member={member} />
        ))}
      </section>

      <h2 className="team-section-title">Senseis</h2>
      <section className="team-container">
        {senseis.map(member => (
          <TeamCard key={member.name} member={member} />
        ))}
      </section>
    </div>
  );
}
