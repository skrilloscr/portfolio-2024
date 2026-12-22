import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useFinePointer, useReducedMotionPref } from '../../lib/useFinePointer';
import neutral from '../../assets/avatar/pose-neutral.webp';
import civil from '../../assets/avatar/pose-civil.webp';
import handover from '../../assets/avatar/pose-handover.webp';
import studio from '../../assets/avatar/pose-studio.webp';
import idea from '../../assets/avatar/pose-idea.webp';
import wave from '../../assets/avatar/pose-wave.webp';
import styles from './Avatar.module.css';

// Illustrated poses of Midhun, made from his photos (see docs/avatar-prompts.md).
const POSES = { neutral, civil, handover, studio, idea, wave };
const SIDE_POSE = { civil: 'civil', studio: 'neutral' };
const LASH = '#2a1a12';
// Eyelids per pose, in the 1024 × 1024 artwork: eye centres, lid radii, skin tone.
const FACE = { eyes: [[391, 372], [542, 372]], r: [34, 19], skin: '#cf8a5f' };
const FACES = {
  studio: { ...FACE, eyes: [[392, 372], [540, 372]], skin: '#d48e5f' },
  idea: { ...FACE, eyes: [[385, 368], [542, 368]], skin: '#d8905f' },
  wave: { eyes: [[452, 308], [553, 308]], r: [25, 14], skin: '#d49a6a' },
};
const BLINK_EVERY = 6000;
const BLINK_FOR = 150;
const TURN = 4; // degrees
const LOOK = { left: -1, right: 1, up: 0 };

/**
 * Midhun as an illustration. Picks the pose for the side (civil: hard hat and vest),
 * or `pose` when given. Turns slightly toward the pointer (or `look`) and blinks.
 * Still under reduced motion.
 */
export default function Avatar({ side, pose, look, label, className = '' }) {
  const chosen = POSES[pose] ? pose : SIDE_POSE[side] || 'neutral';
  const face = FACES[chosen] || FACE;
  const [rx, ry] = face.r;
  const reduce = useReducedMotionPref();
  const fine = useFinePointer();
  const ref = useRef(null);
  const [blink, setBlink] = useState(false);
  const turn = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });
  const shift = useSpring(useMotionValue(0), { stiffness: 160, damping: 22 });

  useEffect(() => {
    if (reduce) return undefined;
    let close;
    const id = setInterval(() => {
      setBlink(true);
      close = setTimeout(() => setBlink(false), BLINK_FOR);
    }, BLINK_EVERY);
    return () => {
      clearInterval(id);
      clearTimeout(close);
    };
  }, [reduce]);

  useEffect(() => {
    const aim = (k) => {
      turn.set(reduce ? 0 : k * TURN);
      shift.set(reduce ? 0 : k * 2);
    };
    if (look && look in LOOK) {
      aim(LOOK[look]);
      return undefined;
    }
    aim(0);
    if (reduce || !fine) return undefined;
    const move = (e) => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      aim(Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 600)));
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [look, reduce, fine, turn, shift]);

  return (
    <div
      ref={ref}
      className={`${styles.root} ${className}`}
      data-pose={chosen}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : 'true'}
    >
      <motion.div className={styles.head} style={{ rotate: turn, x: shift }}>
        <img src={POSES[chosen]} alt="" width="820" height="820" draggable="false" className={styles.art} />
        <svg viewBox="0 0 1024 1024" className={styles.overlay} aria-hidden="true">
          <g data-eyes data-blink={blink ? 'true' : 'false'} data-look={look || (fine && !reduce ? 'pointer' : 'center')}>
            {face.eyes.map(([cx, cy]) => (
              <g key={cx} className={styles.lid} style={{ transform: blink ? 'scaleY(1)' : 'scaleY(0)' }}>
                <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={face.skin} />
                <path d={`M${cx - rx + 1} ${cy + ry * 0.2} Q ${cx} ${cy + ry * 0.75} ${cx + rx - 1} ${cy + ry * 0.2}`} fill="none" stroke={LASH} strokeWidth={rx > 30 ? 5 : 4} strokeLinecap="round" />
              </g>
            ))}
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
