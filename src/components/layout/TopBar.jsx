import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { PERSON_NAME } from '../../data/site';
import { useMediaQuery } from '../../lib/useFinePointer';
import SideSwitch from '../motion/SideSwitch';
import OriginMenu from '../motion/OriginMenu';
import SearchExpand from '../motion/SearchExpand';
import poseCivil from '../../assets/avatar/pose-civil.webp';
import poseNeutral from '../../assets/avatar/pose-neutral.webp';
import styles from './TopBar.module.css';

// The cut-out avatar per side, cropped to head and shoulders by CSS.
const MARK = { civil: ['civil', poseCivil], studio: ['neutral', poseNeutral] };

const GLIDE = { type: 'spring', duration: 0.35, bounce: 0.12 };
// Let the knob travel (and squash) on this page before the page changes.
const SWITCH_DELAY_MS = 260;
// Equivalent sections across the two sides, so switching keeps your place.
const ACROSS = { projects: 'work', work: 'projects', contact: 'contact', about: 'build', build: 'about' };

/** Sticky bar: name, section links with a gliding indicator, optional search, side switch. */
export default function TopBar({ side, sections = [], search }) {
  const narrow = useMediaQuery('(max-width: 760px)');
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [active, setActive] = useState(null);
  const [pendingSide, setPendingSide] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sections]);

  function toggleSide() {
    if (pendingSide) return; // already on its way
    const other = side === 'civil' ? 'studio' : 'civil';
    const hash = active && ACROSS[active] ? `#${ACROSS[active]}` : '';
    const go = () => navigate(`/${other}${hash}`);
    if (reduce) return go();
    setPendingSide(other);
    timer.current = setTimeout(go, SWITCH_DELAY_MS);
  }

  return (
    <header className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.name} aria-label={`${PERSON_NAME}, home`}>
          <span className={styles.mark} aria-hidden="true">
            <img src={(MARK[side] || MARK.studio)[1]} data-pose={(MARK[side] || MARK.studio)[0]} alt="" width="80" height="80" draggable="false" />
          </span>
          <span className={styles.nameText}>{PERSON_NAME}</span>
        </Link>

        {!narrow && sections.length > 0 && (
          <nav aria-label="Sections" className={styles.nav}>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`${styles.link} ${active === s.id ? styles.current : ''}`}
                aria-current={active === s.id ? 'location' : undefined}
                onClick={() => setActive(s.id)}
              >
                {active === s.id && (
                  <motion.span layoutId={`nav-${side}`} className={styles.indicator} transition={reduce ? { duration: 0 } : GLIDE} />
                )}
                <span className={styles.linkText}>{s.label}</span>
              </a>
            ))}
          </nav>
        )}

        <div className={styles.actions}>
          {search && <SearchExpand value={search.value} onChange={search.onChange} />}
          <SideSwitch side={pendingSide || side} onToggle={toggleSide} />
          {narrow && sections.length > 0 && (
            <OriginMenu label="Menu" items={sections.map((s) => ({ label: s.label, href: `#${s.id}` }))} />
          )}
        </div>
      </div>
    </header>
  );
}
