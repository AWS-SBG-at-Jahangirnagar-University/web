import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { SocialIconSprite } from './components/SocialIconSprite';
import { About } from './pages/About';
import { Constitution } from './pages/Constitution';
import { Contact } from './pages/Contact';
import { Events } from './pages/Events';
import { Home } from './pages/Home';
import { Join } from './pages/Join';
import { Privacy } from './pages/Privacy';
import { Team } from './pages/Team';
import { Terms } from './pages/Terms';

const PRELOADER_SESSION_KEY = 'awssbgju_preloader_seen';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppShell() {
  const location = useLocation();
  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.location.pathname !== '/') return false;
    try {
      return window.sessionStorage.getItem(PRELOADER_SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  // Never trigger preloader on subsequent navigations away from /
  useEffect(() => {
    if (location.pathname !== '/' && showPreloader) {
      setShowPreloader(false);
    }
  }, [location.pathname, showPreloader]);

  const handlePreloaderComplete = useCallback(() => {
    try {
      window.sessionStorage.setItem(PRELOADER_SESSION_KEY, '1');
    } catch {
      // Ignore storage access errors in restricted browsers
    }
    setShowPreloader(false);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-void text-ivory">
      <SocialIconSprite />
      <ScrollToTop />

      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-sharp focus:border focus:border-canopy-green focus:bg-void focus:px-4 focus:py-2 focus:font-mono focus:text-[12px] focus:text-ivory"
      >
        Skip to main content
      </a>

      {showPreloader && location.pathname === '/' && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}

      <Navbar />

      <main id="main-content" className="flex-1 pt-16 min-[960px]:pt-[72px]">
        <Routes>
          <Route path="/" element={<Home preloaderDone={!showPreloader} />} />
          <Route path="/events" element={<Events />} />
          <Route path="/team" element={<Team />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/join" element={<Join />} />
          <Route path="/constitution" element={<Constitution />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<Home preloaderDone={!showPreloader} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
