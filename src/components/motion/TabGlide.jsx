import { useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import styles from './TabGlide.module.css';

const GLIDE = { type: 'spring', duration: 0.35, bounce: 0.12 };

/**
 * ARIA tablist with a gliding indicator.
 * tabs: [{ id, label }], value: selected id, onChange(id), layoutId: unique per instance.
 */
export default function TabGlide({ tabs, value, onChange, layoutId, label, className = '' }) {
  const reduce = useReducedMotion();
  const refs = useRef({});

  function select(i) {
    const tab = tabs[(i + tabs.length) % tabs.length];
    onChange(tab.id);
    refs.current[tab.id]?.focus();
  }

  function onKeyDown(e) {
    const i = tabs.findIndex((t) => t.id === value);
    const keys = {
      ArrowRight: () => select(i + 1),
      ArrowLeft: () => select(i - 1),
      Home: () => select(0),
      End: () => select(tabs.length - 1),
    };
    if (keys[e.key]) {
      e.preventDefault();
      keys[e.key]();
    }
  }

  return (
    <div role="tablist" aria-label={label} className={`${styles.list} ${className}`} onKeyDown={onKeyDown}>
      {tabs.map((t) => {
        const selected = t.id === value;
        return (
          <button
            key={t.id}
            ref={(el) => (refs.current[t.id] = el)}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={`${styles.tab} ${selected ? styles.selected : ''}`}
            onClick={() => onChange(t.id)}
          >
            {selected && (
              <motion.span
                layoutId={layoutId}
                className={styles.indicator}
                transition={reduce ? { duration: 0 } : GLIDE}
              />
            )}
            <span className={styles.text}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
