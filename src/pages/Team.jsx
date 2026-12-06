import { TEAM } from "../data/team";
import { asset } from "../config";

const initials = (name) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);

function MemberCard({ member }) {
  const body = (
    <>
      {member.img ? (
        <img src={asset(member.img)} alt={member.name} className="team-photo" loading="lazy" decoding="async" width="180" height="180" />
      ) : (
        <div className="team-photo team-photo-initials" role="img" aria-label={member.name}>{initials(member.name)}</div>
      )}
      <div className="team-info">
        <h3 className="team-name">{member.name}</h3>
        <p className="team-role">{member.role}</p>
        <p className="team-blurb">{member.blurb}</p>
        {member.linkedin && <span className="team-linkedin">LinkedIn ↗</span>}
      </div>
    </>
  );
  return member.linkedin ? (
    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="team-card-link">{body}</a>
  ) : (
    <div className="team-card-link">{body}</div>
  );
}

export default function Team() {
  const leads = TEAM.filter((m) => m.lead);
  const senseis = TEAM.filter((m) => !m.lead);
  return (
    <div className="team-page">
      <div className="team-header">
        <h1>Meet the Team</h1>
        <p>The Senseis dedicated to helping you get into medical school.</p>
      </div>
      <h2 className="team-section-title">Leadership Team</h2>
      <section className="team-container">
        {leads.map((m) => <MemberCard key={m.name} member={m} />)}
      </section>
      <h2 className="team-section-title">Senseis</h2>
      <section className="team-container">
        {senseis.map((m) => <MemberCard key={m.name} member={m} />)}
      </section>
    </div>
  );
}
