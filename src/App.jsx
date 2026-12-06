import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";

// The home page and sign-up load with the app; the other pages load when first visited.
const Process = lazy(() => import("./pages/Process"));
const Team = lazy(() => import("./pages/Team"));
const Resources = lazy(() => import("./pages/Resources"));
const Article = lazy(() => import("./pages/Article"));
const FAQ = lazy(() => import("./pages/FAQ"));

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
        <Suspense fallback={<div className="page-loading" aria-hidden="true" />}>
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
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
