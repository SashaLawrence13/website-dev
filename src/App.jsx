import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Process from "./pages/Process";
import SignUp from "./pages/SignUp";
import Team from "./pages/Team";
import Resources from "./pages/Resources";
import Article from "./pages/Article";
import FAQ from "./pages/FAQ";

const TITLES = {
  "/process": "How It Works",
  "/signup": "Sign Up",
  "/team": "Meet the Team",
  "/resources": "Resources",
  "/faq": "FAQ",
};
const SITE_TITLE = "MedSensei | Free Med School App Support";

// Scroll to the top on every page change and give each page its own tab title.
// Articles set their own title from their heading.
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const name = TITLES[pathname];
    if (name) document.title = `${name} | MedSensei`;
    else if (pathname === "/") document.title = SITE_TITLE;
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/process" element={<Process />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/team" element={<Team />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:slug" element={<Article />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
