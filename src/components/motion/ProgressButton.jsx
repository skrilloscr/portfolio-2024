import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import styles from './ProgressButton.module.css';

const DONE_HOLD_MS = 1200;
const MORPH = { type: 'spring', duration: 0.3, bounce: 0 };
const SWAP = { duration: 0.16, ease: [0.23, 1, 0.32, 1] };

/**
 * A button that morphs into a progress pill while `run()` is pending, shows a check when it
 * resolves, then returns to its label. Clicks are ignored unless idle.
 */
export default function ProgressButton({ label, doneLabel = 'Done', runningLabel = 'Working', run, variant = 'solid', icon = null }) {
  const [state, setState] = useState('idle');
  const busy = useRef(false);
  const timer = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => () => clearTimeout(timer.current), []);

  async function onClick() {
    if (busy.current) return;
    busy.current = true;
    setState('running');
    try {
      await run();
      setState('done');
      timer.current = setTimeout(() => {
        setState('idle');
        busy.current = false;
      }, DONE_HOLD_MS);
    } catch {
      setState('idle');
      busy.current = false;
    }
  }

  const text = state === 'done' ? doneLabel : state === 'running' ? runningLabel : label;

  return (
    <motion.button
      type="button"
      layout={!reduce}
      transition={MORPH}
      className={`${styles.button} ${styles[variant] || ''} ${styles[state]}`}
      onClick={onClick}
      aria-disabled={state !== 'idle'}
    >
      <span className={styles.track} aria-hidden="true">
        <span className={styles.fill} />
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={state}
          className={styles.label}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, filter: 'blur(2px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, filter: 'blur(2px)' }}
          transition={SWAP}
        >
          {state === 'done' && <Check />}
          {state === 'idle' && icon}
          {text}
        </motion.span>
      </AnimatePresence>
      <span className="visually-hidden" aria-live="polite">
        {state === 'done' ? doneLabel : ''}
      </span>
    </motion.button>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <motion.path
        d="M3 8.5l3.2 3L13 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1], delay: 0.05 }}
      />
    </svg>
  );
}
