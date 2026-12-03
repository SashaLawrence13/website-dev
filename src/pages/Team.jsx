import { FaLinkedin } from "react-icons/fa";
import { asset } from "../config";
import { TEAM } from "../data/team";

const initials = (n) => n.split(" ").map(w => w[0]).join("").slice(0, 2);

function Card({ m }) {
  return (
    <article className="member">
      {m.img
        ? <img src={asset(m.img)} alt={m.name} loading="lazy" decoding="async" />
        : <div className="member-initials" aria-hidden="true">{initials(m.name)}</div>}
      <div className="member-body">
        <h3>{m.name}</h3>
        <span className="role">{m.role}</span>
        <p>{m.blurb}</p>
        {m.linkedin && (
          <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label={`${m.name} on LinkedIn`}>
            <FaLinkedin /> LinkedIn
          </a>
        )}
      </div>
    </article>
  );
}

export default function Team() {
  const leads = TEAM.filter(m => m.lead);
  const rest = TEAM.filter(m => !m.lead);
  return (
    <div className="page">
      <header className="page-head">
        <div className="container">
          <span className="eyebrow">Team</span>
          <h1>Meet the Senseis</h1>
          <p>Medical students who just went through it, now helping you do the same.</p>
        </div>
      </header>
      <div className="container">
        <h2 className="group-title">Leadership</h2>
        <div className="team-grid">{leads.map(m => <Card m={m} key={m.name} />)}</div>
        <h2 className="group-title">Senseis</h2>
        <div className="team-grid">{rest.map(m => <Card m={m} key={m.name} />)}</div>
      </div>
    </div>
  );
}
