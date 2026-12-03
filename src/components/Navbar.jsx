import { NavLink, Link } from "react-router-dom";
import { useEffect, useState } from "react";

const links = [
  { to: "/process", label: "How it works" },
  { to: "/team", label: "Team" },
  { to: "/resources", label: "Resources" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className={`nav ${open ? "nav-open" : ""}`}>
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          Med<span>Sensei</span>
        </Link>

        <nav className="nav-links" aria-label="Main">
          {links.map(l => (
            <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/signup" className="btn btn-primary btn-sm" onClick={() => setOpen(false)}>
            Sign up free
          </Link>
        </nav>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
