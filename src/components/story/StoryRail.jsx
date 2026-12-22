import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import styles from './StoryRail.module.css';

/**
 * The spine of each side's story, pinned to the left edge on wide screens.
 * Civil reads it as a site programme (stage n of m, % complete);
 * studio reads it as a commit graph. Purely visual: the top bar is the navigation.
 */
export default function StoryRail({ chapters, variant }) {
  const [active, setActive] = useState(chapters[0]?.id);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const percent = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}`.padStart(2, '0'));

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean);
    if (!els.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting);
        if (hit.length) setActive(hit[hit.length - 1].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapters]);

  const index = Math.max(0, chapters.findIndex((c) => c.id === active));

  return (
    <div className={`${styles.rail} ${styles[variant]}`} aria-hidden="true">
      <div className={styles.head}>
        {variant === 'civil' ? (
          <>
            <span>Stage {String(index + 1).padStart(2, '0')}/{String(chapters.length).padStart(2, '0')}</span>
            <span className={styles.percent}>
              <motion.span>{percent}</motion.span>%
            </span>
          </>
        ) : (
          <span>main · {chapters.length} commits</span>
        )}
      </div>
      <div className={styles.track}>
        <motion.span className={styles.fill} style={{ scaleY: progress }} />
        <ol className={styles.list}>
          {chapters.map((c, i) => (
            <li key={c.id} data-active={c.id === active} data-done={i < index} className={styles.item}>
              <span className={styles.dot} />
              {variant === 'studio' && <span className={styles.hash}>{hash(i)}</span>}
              <span className={styles.label}>{c.label}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// A stable, believable short hash per commit.
function hash(i) {
  return ((i + 3) * 2654435761 >>> 0).toString(16).slice(0, 7);
}
