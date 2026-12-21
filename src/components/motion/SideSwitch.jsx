import { useEffect } from 'react';
import { motion, useSpring, useVelocity, useTransform, useReducedMotion } from 'motion/react';
import styles from './SideSwitch.module.css';

const TRAVEL = 26; // track 56 - knob 24 - padding 2*3
// Stiff spring with a little overshoot: the arrival rebound reads as the squash.
const SPRING = { stiffness: 520, damping: 26, mass: 0.6 };

/** Civil ⇄ Studio switch. The knob stretches with its speed and squashes as it lands. */
export default function SideSwitch({ side, onToggle }) {
  const reduce = useReducedMotion();
  const on = side === 'studio';
  const x = useSpring(on ? TRAVEL : 0, SPRING);
  const v = useVelocity(x);
  const scaleX = useTransform(v, (vel) => 1 + Math.min(Math.abs(vel) / 900, 0.45));
  const scaleY = useTransform(scaleX, (s) => 1 / Math.sqrt(s));

  useEffect(() => {
    if (reduce) x.jump(on ? TRAVEL : 0);
    else x.set(on ? TRAVEL : 0);
  }, [on, reduce, x]);

  return (
    <div className={styles.wrap}>
      <span className={`${styles.side} ${!on ? styles.active : ''}`} aria-hidden="true">Civil</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Studio side"
        className={styles.track}
        onClick={onToggle}
      >
        <motion.span
          className={styles.knob}
          style={reduce ? { x } : { x, scaleX, scaleY }}
        />
      </button>
      <span className={`${styles.side} ${on ? styles.active : ''}`} aria-hidden="true">Studio</span>
    </div>
  );
}
