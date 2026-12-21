import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import styles from './OriginMenu.module.css';

const EASE_OUT = [0.23, 1, 0.32, 1];

/** Disclosure menu whose panel grows out of its trigger. items: [{ label, href }]. */
export default function OriginMenu({ label = 'Menu', items, onSelect }) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState('100% 0%');
  const trigger = useRef(null);
  const panel = useRef(null);
  const root = useRef(null);
  const id = useId();
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    if (!open || !panel.current || !trigger.current) return;
    const t = trigger.current.getBoundingClientRect();
    const p = panel.current.getBoundingClientRect();
    setOrigin(`${t.left + t.width / 2 - p.left}px ${t.top + t.height / 2 - p.top}px`);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onDown(e) {
      if (!root.current?.contains(e.target)) setOpen(false);
    }
    function onKey(e) {
      if (e.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={styles.root}>
      <button
        ref={trigger}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={styles.bars} aria-hidden="true" data-open={open}>
          <span />
          <span />
        </span>
        <span className={styles.triggerText}>{label}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.nav
            ref={panel}
            id={id}
            aria-label={label}
            className={styles.panel}
            style={{ transformOrigin: origin }}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
          >
            <ul>
              {items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => {
                      setOpen(false);
                      onSelect?.(item);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
