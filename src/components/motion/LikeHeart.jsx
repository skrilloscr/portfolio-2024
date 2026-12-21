import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { storage } from '../../lib/storage';
import styles from './LikeHeart.module.css';

const KEY = 'likes';
const HEART =
  'M12 20.5s-7.2-4.4-9.2-8.9C1.4 8.4 3.3 4.6 6.9 4.6c2 0 3.5 1.1 5.1 2.9 1.6-1.8 3.1-2.9 5.1-2.9 3.6 0 5.5 3.8 4.1 7C19.2 16.1 12 20.5 12 20.5z';
// A wide wave so sliding it sideways while it rises reads as liquid sloshing.
const WAVE = 'M0 3 Q3 0 6 3 T12 3 T18 3 T24 3 T30 3 T36 3 T42 3 T48 3 V28 H0 Z';
const FILL = { type: 'spring', duration: 0.7, bounce: 0.35 };

function readLikes() {
  const v = storage.get(KEY, {});
  return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
}

/** Like button whose heart fills with liquid. Stored per visitor only. */
export default function LikeHeart({ id, title }) {
  const [liked, setLiked] = useState(() => Boolean(readLikes()[id]));
  const reduce = useReducedMotion();
  const clip = `heart-${id}`;

  function toggle(e) {
    e.preventDefault();
    e.stopPropagation();
    const next = !liked;
    setLiked(next);
    const likes = readLikes();
    if (next) likes[id] = true;
    else delete likes[id];
    storage.set(KEY, likes);
  }

  return (
    <motion.button
      type="button"
      className={styles.button}
      aria-pressed={liked}
      aria-label={`Like ${title}`}
      onClick={toggle}
      whileTap={reduce ? undefined : { scale: 0.86 }}
      transition={{ type: 'spring', duration: 0.3, bounce: 0.4 }}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <defs>
          <clipPath id={clip}>
            <path d={HEART} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clip})`}>
          <motion.path
            d={WAVE}
            className={styles.liquid}
            initial={false}
            animate={{ y: liked ? 2 : 22, x: liked ? -24 : 0 }}
            transition={reduce ? { duration: 0 } : { y: FILL, x: { duration: 0.9, ease: [0.23, 1, 0.32, 1] } }}
          />
        </g>
        <path d={HEART} className={styles.outline} />
      </svg>
    </motion.button>
  );
}
