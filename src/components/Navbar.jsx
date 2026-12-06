import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/process", label: "Process" },
  { to: "/team", label: "Team" },
  { to: "/resources", label: "Resources" },
  { to: "/faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the phone menu whenever the page changes or Escape is pressed.
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav className="navbar" aria-label="Main">
      <Link to="/" className="logo-link" aria-label="MedSensei home">
        <span className="logo">MedSensei</span>
      </Link>

      <button
        className={`hamburger ${open ? "is-open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="nav-links"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div id="nav-links" className={`nav-links ${open ? "active" : ""}`}>
        {LINKS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? "is-active" : undefined)}>
            {label}
          </NavLink>
        ))}
        <Link to="/signup" className="nav-cta">Sign Up</Link>
      </div>
    </nav>
  );
}
