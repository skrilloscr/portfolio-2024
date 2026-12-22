import { motion } from 'motion/react';
import { useReducedMotionPref } from '../../lib/useFinePointer';
import styles from './Pipeline.module.css';

const EASE = [0.23, 1, 0.32, 1];
const RUN = 1.4;

/** Capabilities drawn as a CI run: the line fills and each stage passes in turn. */
export default function Pipeline({ stages }) {
  const reduce = useReducedMotionPref();
  const at = (i) => (stages.length > 1 ? (RUN * i) / (stages.length - 1) : 0);
  return (
    <div className={styles.pipe} style={{ '--n': stages.length }}>
      <div className={styles.track} aria-hidden="true">
        <motion.span
          className={styles.fill}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          transition={{ duration: RUN, ease: 'linear' }}
        />
      </div>
      <ol className={styles.stages}>
        {stages.map((s, i) => (
          <li key={s.title} className={styles.stage}>
            <motion.span
              className={styles.node}
              aria-hidden="true"
              initial={reduce ? false : { scale: 0.6, opacity: 0.4 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ type: 'spring', duration: 0.4, bounce: 0.3, delay: reduce ? 0 : at(i) }}
            >
              ✓
            </motion.span>
            <span className={styles.job} aria-hidden="true">job {i + 1}/{stages.length}</span>
            <h3 className={styles.title}>{s.title}</h3>
            <p className={styles.body}>{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
