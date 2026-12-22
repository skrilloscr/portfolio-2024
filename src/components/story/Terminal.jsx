import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import AnimatedText from './AnimatedText';
import { useReducedMotionPref } from '../../lib/useFinePointer';
import styles from './Terminal.module.css';

const PAUSE_MS = 420;

/**
 * A terminal that types its commands one after another; each output appears when its command
 * finishes typing. One labelled image to assistive tech. Everything at once under reduced motion.
 */
export default function Terminal({ lines, label, title = '~/studio' }) {
  const reduce = useReducedMotionPref();
  // step: index of the line being typed; typed: how many commands have finished.
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const finish = (i) => () => {
    setTyped((n) => Math.max(n, i + 1));
    timer.current = setTimeout(() => setStep((s) => Math.max(s, i + 1)), PAUSE_MS);
  };

  const shownLines = reduce ? lines : lines.slice(0, step + 1);

  return (
    <div className={styles.term} role="img" aria-label={label}>
      <div className={styles.bar}>
        <span className={styles.lights}>
          <i />
          <i />
          <i />
        </span>
        <span className={styles.title}>{title}</span>
      </div>
      <div className={styles.body}>
        {shownLines.map((l, i) => (
          <div key={l.cmd} className={styles.line}>
            <p className={styles.cmd}>
              <span className={styles.prompt}>$</span>
              {reduce ? <span>{l.cmd}</span> : <AnimatedText text={l.cmd} mode="type" delay={i === 0 ? 0.6 : 0.1} onDone={finish(i)} />}
            </p>
            {(reduce || typed > i) && (
              <motion.p
                className={styles.out}
                initial={reduce ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
              >
                <span className={styles.ok}>✓</span> {l.out}
              </motion.p>
            )}
          </div>
        ))}
        {!reduce && typed === lines.length && (
          <p className={styles.cmd}>
            <span className={styles.prompt}>$</span>
            <span className={styles.idle} />
          </p>
        )}
      </div>
    </div>
  );
}
