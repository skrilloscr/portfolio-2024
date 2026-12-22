import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useReducedMotionPref } from '../../lib/useFinePointer';
import styles from './BuildSequence.module.css';

const PHASE_RANGES = [
  [0, 0.25],
  [0.25, 0.5],
  [0.5, 0.75],
  [0.75, 1],
];

/**
 * A pinned section that builds the project as you scroll: a dashed set-out drawing,
 * then partitions and services, then finishes, then the handover stamp.
 * Under reduced motion it is a static, finished drawing.
 */
export default function BuildSequence({ project, stage }) {
  const reduce = useReducedMotionPref();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const done = useMotionValue(1);
  const p = reduce ? done : scrollYProgress;
  const [phase, setPhase] = useState(reduce ? project.phases.length - 1 : 0);
  const days = project.durationDays;
  const counter = useTransform(p, (v) => `Day ${String(Math.round(Math.min(1, v * 1.08) * days)).padStart(2, '0')}`);

  useMotionValueEvent(p, 'change', (v) => {
    setPhase(Math.min(project.phases.length - 1, Math.floor(v * project.phases.length)));
  });

  return (
    <section
      ref={ref}
      className={styles.wrap}
      data-static={reduce ? 'true' : 'false'}
      aria-labelledby="build-title"
    >
      <div className={styles.sticky}>
        <div className={`container ${styles.grid}`}>
          <div className={styles.text}>
            {stage && <p className={styles.stage}>{stage}</p>}
            <h2 id="build-title" className={styles.title}>{project.title}</h2>
            <p className={styles.lede}>
              {days} days, shell & core to handover. {project.summary}
            </p>
            <ol className={styles.phases} aria-label="Phases">
              {project.phases.map((ph, i) => (
                <li key={ph} data-state={i < phase ? 'done' : i === phase ? 'active' : 'todo'}>
                  <span className={styles.phaseNo}>{String(i + 1).padStart(2, '0')}</span>
                  {ph}
                </li>
              ))}
            </ol>
            <Link to={`/civil/${project.slug}`} className={styles.link}>
              Read the case study <span aria-hidden="true">→</span>
            </Link>
          </div>

          <figure className={styles.figure}>
            <div className={styles.sheet}>
              <Drawing p={p} />
              <span className={styles.counter} data-counter aria-hidden="true">
                {reduce ? `Day ${days}` : <motion.span>{counter}</motion.span>}
                <span className={styles.of}> / {days}</span>
              </span>
            </div>
            <figcaption className={styles.caption}>
              Section through the unit, ground and first floor. Illustrative drawing.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

const [P1, P2, P3, P4] = PHASE_RANGES;
const within = ([a, b], from, to) => [a + (b - a) * from, a + (b - a) * to];

function Draw({ p, range, ...props }) {
  const len = useTransform(p, range, [0, 1]);
  const opacity = useTransform(p, [range[0], range[0] + 0.01], [0, 1]);
  return <motion.path {...props} style={{ pathLength: len, opacity }} />;
}

function Rise({ p, range, children }) {
  const scaleY = useTransform(p, range, [0, 1]);
  return (
    <motion.g style={{ scaleY, transformBox: 'fill-box', transformOrigin: '50% 100%' }}>{children}</motion.g>
  );
}

function Fade({ p, range, children }) {
  const opacity = useTransform(p, range, [0, 1]);
  return <motion.g style={{ opacity }}>{children}</motion.g>;
}

function Stamp({ p }) {
  const range = within(P4, 0.45, 0.8);
  const opacity = useTransform(p, range, [0, 1]);
  const scale = useTransform(p, range, [1.5, 1]);
  const rotate = useTransform(p, range, [-24, -9]);
  return (
    <motion.g style={{ opacity, scale, rotate, transformBox: 'fill-box', transformOrigin: '50% 50%' }}>
      <rect x="520" y="318" width="190" height="76" rx="6" className={styles.stampBox} />
      <text x="615" y="350" textAnchor="middle" className={styles.stampBig}>HANDED OVER</text>
      <text x="615" y="376" textAnchor="middle" className={styles.stampSmall}>INSPECTED · APPROVED</text>
    </motion.g>
  );
}

const GRID_X = [80, 293, 507, 720];

function Drawing({ p }) {
  return (
    <svg viewBox="0 0 800 500" className={styles.svg} aria-hidden="true">
      {/* Phase 1: set-out. Grid lines, bubbles, dashed shell. */}
      <Fade p={p} range={within(P1, 0, 0.3)}>
        {GRID_X.map((x, i) => (
          <g key={x}>
            <line x1={x} y1="66" x2={x} y2="460" className={styles.gridLine} />
            <circle cx={x} cy="50" r="14" className={styles.bubble} />
            <text x={x} y="55" textAnchor="middle" className={styles.bubbleText}>{'ABCD'[i]}</text>
          </g>
        ))}
        <text x="742" y="444" className={styles.level}>L0</text>
        <text x="742" y="274" className={styles.level}>L1</text>
        <text x="742" y="104" className={styles.level}>RF</text>
      </Fade>
      <Draw p={p} range={within(P1, 0.1, 0.9)} d="M80 440 V100 H720 V440" className={styles.dashed} />
      <Draw p={p} range={within(P1, 0.3, 1)} d="M80 270 H720" className={styles.dashed} />
      <line x1="40" y1="440" x2="760" y2="440" className={styles.ground} />

      {/* Phase 2: partitions rise, services run under the slabs. */}
      <Fade p={p} range={within(P2, 0, 0.2)}>
        <rect x="80" y="96" width="640" height="8" className={styles.slab} />
        <rect x="80" y="266" width="640" height="8" className={styles.slab} />
        <rect x="76" y="100" width="8" height="340" className={styles.slab} />
        <rect x="716" y="100" width="8" height="340" className={styles.slab} />
      </Fade>
      <Rise p={p} range={within(P2, 0.1, 0.5)}>
        <rect x="290" y="274" width="6" height="166" className={styles.wall} />
      </Rise>
      <Rise p={p} range={within(P2, 0.2, 0.6)}>
        <rect x="504" y="104" width="6" height="162" className={styles.wall} />
      </Rise>
      <Rise p={p} range={within(P2, 0.3, 0.7)}>
        <rect x="560" y="274" width="6" height="166" className={styles.wall} />
      </Rise>
      <Draw p={p} range={within(P2, 0.45, 0.85)} d="M96 290 H700 M240 290 V306 M430 290 V306 M640 290 V306" className={styles.duct} />
      <Draw p={p} range={within(P2, 0.55, 1)} d="M96 120 H700 M200 120 V136 M400 120 V136 M610 120 V136" className={styles.duct} />

      {/* Phase 3: finishes and joinery, scaled for small children. */}
      <Fade p={p} range={within(P3, 0, 0.35)}>
        <rect x="84" y="274" width="206" height="166" className={styles.roomA} />
        <rect x="296" y="274" width="264" height="166" className={styles.roomB} />
        <rect x="566" y="274" width="150" height="166" className={styles.roomC} />
        <rect x="84" y="104" width="420" height="162" className={styles.roomC} />
        <rect x="510" y="104" width="206" height="162" className={styles.roomA} />
      </Fade>
      <Fade p={p} range={within(P3, 0.3, 0.7)}>
        {/* cubbies */}
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect key={`${r}-${c}`} x={110 + c * 30} y={360 + r * 24} width="26" height="20" className={styles.joinery} />
          )),
        )}
        {/* low tables */}
        <rect x="330" y="398" width="90" height="8" className={styles.joinery} />
        <rect x="340" y="406" width="6" height="34" className={styles.joinery} />
        <rect x="404" y="406" width="6" height="34" className={styles.joinery} />
        <rect x="450" y="404" width="70" height="8" className={styles.joinery} />
        {/* slide */}
        <path d="M590 440 C 600 380, 640 350, 690 340 L 690 440" className={styles.slide} />
        {/* first floor: sleep room and reading nook */}
        {[0, 1, 2, 3].map((c) => (
          <rect key={c} x={120 + c * 90} y="236" width="70" height="14" rx="7" className={styles.joinery} />
        ))}
        <circle cx="612" cy="226" r="26" className={styles.rug} />
      </Fade>
      <Fade p={p} range={within(P3, 0.55, 1)}>
        <rect x="140" y="140" width="80" height="56" className={styles.glass} />
        <rect x="270" y="140" width="80" height="56" className={styles.glass} />
        <rect x="560" y="140" width="100" height="56" className={styles.glass} />
      </Fade>

      {/* Phase 4: inspections signed off, then the stamp. */}
      {[
        [186, 320],
        [430, 330],
        [306, 160],
        [612, 170],
      ].map(([x, y], i) => (
        <Fade key={i} p={p} range={within(P4, i * 0.1, i * 0.1 + 0.15)}>
          <circle cx={x} cy={y} r="13" className={styles.check} />
          <path d={`M${x - 6} ${y} l4 4 l8 -9`} className={styles.tick} />
        </Fade>
      ))}
      <Stamp p={p} />
    </svg>
  );
}
