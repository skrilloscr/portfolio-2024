import { Routes, Route, useLocation, useNavigationType } from 'react-router';
import { AnimatePresence } from 'motion/react';
import { useEffect, useRef } from 'react';
import Landing from './pages/Landing';
import Civil from './pages/Civil';
import CivilProject from './pages/CivilProject';
import Studio from './pages/Studio';
import StudioProject from './pages/StudioProject';
import NotFound from './pages/NotFound';
import PageTransition from './components/layout/PageTransition';

function scrollToHash(hash) {
  const el = hash && document.getElementById(hash.slice(1));
  if (el) el.scrollIntoView();
  else window.scrollTo(0, 0);
}

export default function App() {
  const location = useLocation();
  const navType = useNavigationType();
  // Remember where each history entry was scrolled to, so Back returns there.
  const positions = useRef({});
  const latest = useRef({ key: location.key, navType });
  latest.current = { key: location.key, navType };

  // Key of the page actually on screen; it only changes once the new page has mounted,
  // so the outgoing page's scroll position never overwrites the saved one.
  const shownKey = useRef(location.key);

  useEffect(() => {
    let frame = 0;
    const save = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        positions.current[shownKey.current] = window.scrollY;
      });
    };
    window.addEventListener('scroll', save, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', save);
    };
  }, []);

  function onPageEntered() {
    const { key, navType: type } = latest.current;
    const saved = positions.current[key];
    shownKey.current = key;
    if (type === 'POP' && saved != null) window.scrollTo(0, saved);
    else scrollToHash(window.location.hash);
  }

  // Same page, new hash (e.g. the side switch keeping your section): scroll straight there.
  useEffect(() => {
    if (location.hash) scrollToHash(location.hash);
  }, [location.hash]);

  return (
    <>
      {/* New page: scroll once it has mounted (after the old one faded out), so the old page never jumps. */}
      <AnimatePresence mode="wait" initial={false}>
        <PageTransition key={location.pathname} onMount={onPageEntered}>
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/civil" element={<Civil />} />
            <Route path="/civil/:slug" element={<CivilProject />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/studio/:slug" element={<StudioProject />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </>
  );
}
