import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import TiltCard from './motion/TiltCard';
import LikeHeart from './motion/LikeHeart';
import ImageWithSkeleton from './motion/ImageWithSkeleton';
import styles from './ProjectCard.module.css';

const ENTER_EASE = [0.23, 1, 0.32, 1];

/**
 * Project card for both sides. With `to`, the whole card links to the detail page;
 * without it, `actions` (external links) are shown instead.
 */
export default function ProjectCard({ project, variant, to, meta, actions, index = 0, size = 'default' }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      layout={reduce ? false : 'position'}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.45, ease: ENTER_EASE, delay: Math.min(index, 6) * 0.05 }}
      className={`${styles.slot} ${styles[size] || ''}`}
    >
      <TiltCard className={styles.tilt}>
        <article className={`${styles.card} ${styles[variant]}`}>
          <div className={styles.media}>
            <ImageWithSkeleton
              src={project.image}
              alt={project.image ? `${project.title} screenshot` : ''}
              ratio={size === 'wide' ? '16 / 9' : '4 / 3'}
              variant={variant}
              position={project.imagePosition}
              placeholderLabel={variant === 'civil' ? 'Site photo coming soon' : 'Screenshot coming soon'}
            />
            <div className={styles.like}>
              <LikeHeart id={`${variant}:${project.slug}`} title={project.title} />
            </div>
          </div>
          <div className={styles.body}>
            <h3 className={styles.title}>
              {to ? (
                <Link to={to} className={styles.stretched}>
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </h3>
            {meta && <p className={styles.meta}>{meta}</p>}
            {project.summary && size !== 'compact' && <p className={styles.summary}>{project.summary}</p>}
            {actions && <div className={styles.actions}>{actions}</div>}
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}
