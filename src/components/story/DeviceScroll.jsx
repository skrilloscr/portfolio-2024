import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform } from 'motion/react';
import AnimatedText from './AnimatedText';
import { useReducedMotionPref } from '../../lib/useFinePointer';
import styles from './DeviceScroll.module.css';

// Illustrative programme rows for the interface preview. Sample data, not a real project.
const ROWS = [
  { name: 'Approvals', start: 0, len: 18, critical: true, done: 1 },
  { name: 'Strip-out', start: 10, len: 12, done: 1 },
  { name: 'Partitions', start: 20, len: 16, critical: true, done: 0.8 },
  { name: 'MEP first fix', start: 24, len: 18, done: 0.5 },
  { name: 'Ceilings', start: 38, len: 12, critical: true, done: 0.1 },
  { name: 'Finishes', start: 46, len: 14, done: 0 },
  { name: 'Snagging', start: 58, len: 7, critical: true, done: 0 },
];
const SPAN = 65;
const TODAY = 33;

/**
 * The flagship rises out of the page: a browser window that tilts flat as it scrolls into view,
 * showing a coded preview of the product's programme screen.
 */
export default function DeviceScroll({ project, stage }) {
  const reduce = useReducedMotionPref();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  return (
    <section ref={ref} className={`container ${styles.wrap}`} aria-labelledby="flagship-title">
      <div className={styles.head}>
        {stage && <p className={styles.stage}>{stage}</p>}
        <AnimatedText as="h2" id="flagship-title" text={project.title} mode="scramble" start="view" className={styles.title} />
        <p className={styles.lede}>{project.summary}</p>
        <Link to={`/studio/${project.slug}`} className={styles.link}>
          Open the case study <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className={styles.stagebox}>
        <motion.div data-device className={styles.device} style={reduce ? undefined : { rotateX, scale, y }}>
          <div className={styles.chrome}>
            <span className={styles.lights}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.url}>localhost:3000/projects/nursery-fit-out/programme</span>
          </div>
          <Screen />
        </motion.div>
      </div>
    </section>
  );
}

function Screen() {
  return (
    <div className={styles.screen} role="img" aria-label="Interface preview of the programme screen, with sample data">
      <aside className={styles.side}>
        <p className={styles.brand}>SitePilot</p>
        <ul>
          <li data-on="true">Programme</li>
          <li>Work packages</li>
          <li>Progress</li>
          <li>Site evidence</li>
          <li>Reports</li>
        </ul>
      </aside>
      <div className={styles.main}>
        <div className={styles.kpis}>
          <Kpi label="Planned" value={58} />
          <Kpi label="Reported" value={54} />
          <Kpi label="Verified" value={49} accent />
        </div>
        <div className={styles.gantt}>
          <div className={styles.scale}>
            {[0, 13, 26, 39, 52, 65].map((d) => (
              <span key={d} style={{ left: `${(d / SPAN) * 100}%` }}>D{d}</span>
            ))}
          </div>
          {ROWS.map((r) => (
            <div key={r.name} className={styles.row}>
              <span className={styles.rowName}>{r.name}</span>
              <span className={styles.lane}>
                <span
                  className={styles.task}
                  data-critical={r.critical ? 'true' : 'false'}
                  style={{ left: `${(r.start / SPAN) * 100}%`, width: `${(r.len / SPAN) * 100}%` }}
                >
                  <span className={styles.done} style={{ width: `${r.done * 100}%` }} />
                </span>
              </span>
            </div>
          ))}
          <span className={styles.today} style={{ left: `calc(var(--name-w) + (100% - var(--name-w)) * ${TODAY / SPAN})` }} />
        </div>
        <p className={styles.sample}>Sample data</p>
      </div>
    </div>
  );
}

function Kpi({ label, value, accent }) {
  return (
    <div className={styles.kpi} data-accent={accent ? 'true' : 'false'}>
      <span>{label}</span>
      <strong>{value}%</strong>
      <i style={{ width: `${value}%` }} />
    </div>
  );
}
