import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { PERSON_NAME, ROLE } from '../data/site';
import { civilStats } from '../data/civil';
import { studioProjects } from '../data/studio';
import { useMediaQuery, useReducedMotionPref } from '../lib/useFinePointer';
import { usePageMeta } from '../lib/usePageMeta';
import Avatar from '../components/story/Avatar';
import AnimatedText from '../components/story/AnimatedText';
import TwinBuilding from '../components/story/TwinBuilding';
import styles from './Landing.module.css';

// Where the seam sits (percent of the width from the left) for each state.
const SEAM = { rest: 55, civil: 65, studio: 42, chooseCivil: 100, chooseStudio: 0 };
const SEAM_MOVE = { type: 'spring', duration: 0.6, bounce: 0.1 };
const INSTANT = { duration: 0 };
const CHOOSE = { duration: 0.5, ease: [0.77, 0, 0.175, 1] };

const featured = studioProjects.find((p) => p.featured);

/** Split landing: civil (paper) and studio (night). Hover moves the seam; choosing a side wipes into it. */
export default function Landing() {
  usePageMeta({
    title: 'Project Engineer & Software Studio',
    description: `${PERSON_NAME}: ${ROLE.toLowerCase()} on education projects in Dubai, and an independent software studio.`,
  });
  const stacked = useMediaQuery('(max-width: 760px), (max-height: 560px)');
  const reduce = useReducedMotionPref();
  const navigate = useNavigate();
  const [hover, setHover] = useState('rest');
  const [chosen, setChosen] = useState(null);

  const state = chosen ? (chosen === 'civil' ? 'chooseCivil' : 'chooseStudio') : hover;
  const seam = SEAM[state];
  // Reduced motion keeps the split (both sides and the twin building stay visible); the seam just jumps.
  const animated = !stacked && !reduce;
  const move = reduce ? INSTANT : chosen ? CHOOSE : SEAM_MOVE;

  function choose(side) {
    return (e) => {
      if (!animated || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      setChosen(side);
    };
  }

  // Each link fills its whole layer (the clip-path decides where it can be hit);
  // only the content area is pinned, so text never moves with the seam.
  const civil = (areaStyle) => (
    <Link
      to="/civil"
      className={styles.fill}
      onClick={choose('civil')}
      onPointerEnter={() => setHover('civil')}
      onFocus={() => setHover('civil')}
    >
      <div data-area="civil" className={`${styles.half} ${styles.civilHalf}`} style={areaStyle}>
      <div className={styles.content}>
        <p className={styles.kicker}>Civil engineering</p>
        <AnimatedText as="h2" className={styles.title} text="Education spaces, delivered on time." mode="rise" delay={0.15} />
        <p className={styles.lede}>
          {ROLE} at an educational architecture firm in Dubai, learning the civil side one site at a time: renovations,
          fit-outs and systems work in schools and nurseries.
        </p>
        <p className={styles.fact}>
          <span>{civilStats.count} education projects</span>
          <span className={styles.dot} aria-hidden="true" />
          <span>
            {civilStats.minDays}–{civilStats.maxDays} days each
          </span>
        </p>
        <span className={styles.cta}>
          View profile <Arrow />
        </span>
      </div>
      </div>
    </Link>
  );

  const studio = (areaStyle) => (
    <Link
      to="/studio"
      className={styles.fill}
      onClick={choose('studio')}
      onPointerEnter={() => setHover('studio')}
      onFocus={() => setHover('studio')}
    >
      <div data-area="studio" className={`${styles.half} ${styles.studioHalf}`} style={areaStyle}>
      <div className={styles.content}>
        <p className={styles.kicker}>Software studio</p>
        <AnimatedText as="h2" className={styles.title} text="Ideas, shipped as software." mode="scramble" delay={0.5} />
        <p className={styles.lede}>
          An independent studio building web apps, construction tech and immersive websites.
        </p>
        <p className={styles.fact}>
          <span>Now building</span>
          <span className={styles.dot} aria-hidden="true" />
          <span>{featured.title}</span>
        </p>
        <span className={styles.cta}>
          See the work <Arrow />
        </span>
      </div>
      </div>
    </Link>
  );

  const identity = (
    <header className={styles.identity}>
      <span className={styles.photo}>
        <Avatar
          side={hover === 'civil' ? 'civil' : hover === 'studio' ? 'studio' : undefined}
          look={hover === 'civil' ? 'left' : hover === 'studio' ? 'right' : undefined}
        />
      </span>
      <h1 className={styles.name}>{PERSON_NAME}</h1>
    </header>
  );

  return (
    <main className={styles.page} onPointerLeave={() => !chosen && setHover('rest')}>
      {stacked ? (
        <div className={styles.stack}>
          <div className={styles.identityStatic}>{identity}</div>
          <div data-theme="civil" className={`${styles.layer} ${styles.civilBg}`}>
            {civil()}
            <TwinBuilding variant="drawing" className={styles.twin} />
          </div>
          <div data-theme="studio" className={`${styles.layer} ${styles.studioBg}`}>
            {studio()}
            <TwinBuilding variant="wireframe" className={styles.twin} />
          </div>
        </div>
      ) : (
        <div className={styles.split}>
          {/* DOM order matches reading order (name, civil, studio); z-index does the stacking. */}
          <motion.div
            className={styles.identityOnSeam}
            initial={false}
            animate={{ x: `${seam}vw`, opacity: chosen ? 0 : 1 }}
            transition={move}
          >
            {identity}
          </motion.div>
          <motion.div
            data-theme="civil"
            className={`${styles.layer} ${styles.over} ${styles.civilBg}`}
            initial={false}
            animate={{ clipPath: `inset(0% ${100 - seam}% 0% 0%)` }}
            transition={move}
            onAnimationComplete={() => chosen && navigate(`/${chosen}`)}
          >
            {civil({ position: 'absolute', top: 0, bottom: 0, left: 0, right: `${100 - SEAM.studio}%` })}
            <TwinBuilding variant="drawing" className={styles.twin} />
          </motion.div>
          <div data-theme="studio" className={`${styles.layer} ${styles.under} ${styles.studioBg}`}>
            {studio({ position: 'absolute', top: 0, bottom: 0, right: 0, left: `${SEAM.civil}%` })}
            <TwinBuilding variant="wireframe" className={styles.twin} />
          </div>
          <motion.div
            className={styles.seam}
            aria-hidden="true"
            initial={false}
            animate={{ x: `${seam}vw`, opacity: chosen ? 0 : 1 }}
            transition={move}
          />
        </div>
      )}
    </main>
  );
}

function Arrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="arrow">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
