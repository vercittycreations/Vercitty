import { MotionConfig } from 'motion/react';
import { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Link, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { WorkSection } from './components/WorkSection';
import { WorkPage } from './components/WorkPage';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { TeamSection } from './components/TeamSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
// Legal Pages
import Privacy from './components/Privacy';
import TermsService from './components/TermsService';
import Cookie from './components/Cookie';
import Disclaimer from './components/Disclaimer';

function Home() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <div id="about">
        <AboutSection />
        <TeamSection />
        <ProcessSection />
      </div>
      <ContactSection />
    </>
  );
}

function NotFound() {
  return (
    <section className="shell pb-24 pt-10">
      <h1 className="text-title">This page doesn't exist.</h1>
      <Link to="/" className="btn btn-primary mt-8">
        Go to the homepage
      </Link>
    </section>
  );
}

const pageTitles: Record<string, string> = {
  '/work': 'Work | Vercitty Creations',
  '/privacy': 'Privacy Policy | Vercitty Creations',
  '/terms': 'Terms of Service | Vercitty Creations',
  '/cookies': 'Cookie Policy | Vercitty Creations',
  '/disclaimer': 'Disclaimer | Vercitty Creations',
};

function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = pageTitles[pathname] ?? 'Vercitty Creations';
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    // Back/forward: leave the scroll position to the browser. A first load ('default' key) still has to find its #section.
    if (navigationType === 'POP' && !(key === 'default' && hash)) return;

    const smooth = samePage && key !== 'default' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = smooth ? 'smooth' : 'instant';
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [pathname, hash, key, navigationType]);

  return null;
}

function Page() {
  const { pathname } = useLocation();
  return (
    <div id="page">
      <main id="main" tabIndex={-1} key={pathname} className="animate-page-in outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<TermsService />} />
          <Route path="/cookies" element={<Cookie />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      {/* Transitions off: Back must render the page before the browser restores its scroll position */}
      <Router useTransitions={false}>
        <a href="#main" className="btn btn-primary fixed left-4 top-2 z-[60] -translate-y-20 focus:translate-y-0">
          Skip to content
        </a>
        <Navigation />
        <Page />
        <RouteEffects />
      </Router>
    </MotionConfig>
  );
}

export default App;
